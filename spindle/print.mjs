// The gallery works without the inference worker. Keep a link to the displayed
// image independent of any edits in the form that have yet to be rendered.
const el = id => document.getElementById(id)
const recent = new Map()
const initialCost = el('cost').textContent
const axes = ['shape','ink']
let worker, pending, current, examples = [2043]

function readSeed(text) {
  const value = text?.trim()
  return /^\d+$/.test(value) && Number(value) <= 0xffffffff ? Number(value) : null
}
function key({seed,shape=0,ink=0}) {
  const params = new URLSearchParams({seed})
  if (shape) params.set('shape',shape)
  if (ink) params.set('ink',ink)
  params.set('kimg','8000')
  return '#' + params
}
function label({seed,shape=0,ink=0}) {
  return 'Seed '+seed + (shape || ink ? ' · Shape '+shape+' · Ink '+ink : '')
}
function status(message, problem=false) {
  el('status').textContent = message
  el('status').classList.toggle('problem',problem)
}
function edit(values) {
  if (values.shape || values.ink) document.querySelector('details').open = true
  for (const axis of axes) {
    el(axis).value = values[axis] || 0
    el(axis+'Value').value = el(axis).valueAsNumber.toFixed(2)
  }
}
function tile(input, draw) {
  const button = document.createElement('button')
  const img = new Image()
  img.alt = ''
  img.src = draw || 'examples/' + input.seed + '.webp'
  button.append(img,String(input.seed))
  button.className = 'tile'
  button.dataset.seed = input.seed
  button.dataset.key = key(input)
  button.setAttribute('aria-label',label(input))
  button.onclick = () => {
    display(input,draw)
    history.replaceState(null,'',key(input))
    el('generate').focus({preventScroll:true})
    el('studio').scrollIntoView()
  }
  return button
}
function display(input, draw) {
  current = key(input)
  const {seed,shape,ink} = input
  const studio = !shape && !ink && examples.includes(seed)
  const src = draw || (studio ? 'examples/'+seed+'.png' : '')
  el('seed').value = seed
  edit(input)
  el('print').hidden = el('tools').hidden = !src
  el('empty').hidden = !!src
  if (src) {
    el('print').src = el('save').href = src
    el('print').alt = label(input)
    el('save').download = 'spindle-v1-8000-'+seed+(shape||ink ? '-s'+shape+'-i'+ink : '')+'.png'
  }
  el('caption').textContent = label(input)
  el('kind').textContent = src ? (draw ? 'Browser' : 'Studio PNG') + ' · 256 × 256' : ''
  for (const button of document.querySelectorAll('.tile')) {
    const active = button.dataset.key === current && (button.parentNode === el('recent')) === !!draw
    button.setAttribute('aria-pressed',String(active))
  }
  status('')
}
function navigate() {
  if (['#selection','#model'].includes(location.hash) && current) return
  const params = new URLSearchParams(location.hash.slice(1))
  // Unversioned links were shared by the first Spindle gallery.
  if (params.has('seed') && (!params.has('kimg') || params.get('kimg')==='1000')) {
    location.replace('../spindle-1000/'+location.hash)
    return
  }
  if (params.has('kimg') && params.get('kimg')!=='8000') {
    display({seed:2043})
    return status('This link names an unknown Spindle version.',true)
  }
  const input = {seed:params.has('seed') ? readSeed(params.get('seed')) : 2043}
  for (const axis of axes) {
    const value = Number(params.get(axis))
    if (!Number.isFinite(value) || Math.abs(value) > Number(el(axis).max) ||
        Math.abs(Math.round(value*20)-value*20) > 1e-8) {
      display({seed:2043})
      return status('The layer settings in this link are invalid.',true)
    }
    input[axis] = Math.round(value*20)/20
  }
  if (input.seed === null) {
    display({seed:2043})
    return status('This link has an invalid seed. Try a whole number from 0 to 4,294,967,295.',true)
  }
  display(input,recent.get(key(input))?.src)
}

function lock(active) {
  for (const control of document.querySelectorAll('button, input')) control.disabled = active
  el('generate').textContent = active ? 'Generating…' : 'Generate print'
}
function fail() {
  worker?.terminate()
  worker = pending = null
  lock(false)
  el('random').textContent = 'Random seed'
  el('cost').textContent = initialCost
  status('Couldn’t draw this seed. Check your connection or try a browser with WebAssembly SIMD. The studio prints are still available.',true)
}
function receive({data:{rgb,error}}) {
  if (error || rgb?.length !== 256*256*3) return fail()
  const input = pending
  pending = null
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const ctx = canvas.getContext('2d')
  const image = ctx.createImageData(256,256)
  for (let i=0,j=0; i<rgb.length; i+=3,j+=4) {
    image.data[j] = rgb[i]
    image.data[j+1] = rgb[i+1]
    image.data[j+2] = rgb[i+2]
    image.data[j+3] = 255
  }
  ctx.putImageData(image,0,0)
  const src = canvas.toDataURL('image/png')
  recent.delete(key(input))
  recent.set(key(input),{input,src})
  if (recent.size > 8) recent.delete(recent.keys().next().value)
  el('recent').replaceChildren(...Array.from(recent.values(),r=>tile(r.input,r.src)).reverse())
  el('recent').scrollLeft = 0
  el('history').hidden = false
  el('cost').textContent = 'Spindle is ready. Try a different seed or change the shape and ink.'
  el('random').textContent = 'Surprise me'
  lock(false)
  history.replaceState(null,'',key(input))
  display(input,src)
  status('Drew seed '+input.seed+' on your device.')
}

el('form').onsubmit = event => {
  event.preventDefault()
  if (pending) return
  const seed = readSeed(el('seed').value)
  if (seed === null) {
    status('Enter a whole number from 0 to 4,294,967,295.',true)
    return el('seed').focus()
  }
  pending = {seed,shape:el('shape').valueAsNumber,ink:el('ink').valueAsNumber}
  lock(true)
  status(worker ? 'Drawing seed '+seed+'…' : 'Loading Spindle…')
  try {
    worker ??= new Worker(new URL('./worker.mjs',import.meta.url),{type:'module'})
    worker.onerror = worker.onmessageerror = fail
    worker.onmessage = receive
    worker.postMessage(pending)
  } catch { fail() }
}
el('random').onclick = () => {
  el('seed').value = crypto.getRandomValues(new Uint32Array(1))[0]
  if (worker) el('form').requestSubmit()
  else status('Choose Generate print to draw this seed.')
}
for (const axis of axes) {
  el(axis).oninput = () => { el(axis+'Value').value = el(axis).valueAsNumber.toFixed(2) }
}
el('reset').onclick = () => edit({})
el('copy').onclick = async () => {
  const link = new URL(location.href)
  link.hash = current
  try {
    await navigator.clipboard.writeText(link.href)
    status('Print link copied.')
  } catch { window.prompt('Copy this print link',link.href) }
}
window.addEventListener('hashchange',()=>{
  if (pending) {
    worker.terminate()
    pending = worker = null
    lock(false)
    el('cost').textContent = initialCost
    el('random').textContent = 'Random seed'
  }
  navigate()
})
window.addEventListener('pagehide',()=>{
  worker?.terminate()
  pending = worker = null
  lock(false)
  el('cost').textContent = initialCost
  el('random').textContent = 'Random seed'
  status('')
})
try {
  examples = await (await fetch('examples.json')).json()
  el('examples').replaceChildren(...examples.map(seed=>tile({seed})))
} catch {
  el('examples').textContent = 'The selection didn’t load. Refresh to try again.'
}
navigate()
