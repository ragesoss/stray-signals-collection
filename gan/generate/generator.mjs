const el = id => document.getElementById(id)
const recent = new Map()
const limit = 4294967295
const initialCost = el('cost').textContent
let worker, busy = false, examples = []

function readSeed(text) {
  const value = text?.trim()
  return /^\d+$/.test(value) && Number(value) <= limit ? Number(value) : null
}

function status(message, problem = false) {
  el('status').textContent = message
  el('status').classList.toggle('problem', problem)
}

function tile(seed, src, original) {
  const button = document.createElement('button')
  const img = new Image()
  img.alt = ''
  img.src = src
  button.append(img, String(seed))
  button.className = 'tile'
  button.dataset.seed = seed
  button.setAttribute('aria-label', 'Seed ' + seed)
  button.addEventListener('click', () => {
    display(seed, original ? undefined : src)
    history.replaceState(null, '', '#seed=' + seed)
    el('generate').focus({preventScroll:true})
    el('studio').scrollIntoView()
  })
  return button
}

function display(seed, drawn) {
  const src = drawn || (examples.includes(seed) ? 'examples/' + seed + '.png' : '')
  el('seed').value = seed
  el('print').hidden = el('tools').hidden = !src
  el('empty').hidden = !!src
  if (src) {
    el('print').src = el('save').href = src
    el('print').alt = 'Generated print for seed ' + seed
    el('save').download = 'far-afield-' + seed + '.png'
  }
  el('caption').textContent = 'Seed ' + seed
  el('kind').textContent = src ? (drawn ? 'Browser' : 'Studio PNG') + ' · 256 × 256' : ''
  for (const button of document.querySelectorAll('.tile')) {
    const active = Number(button.dataset.seed) === seed &&
      (button.parentNode === el('recent')) === !!drawn
    button.setAttribute('aria-pressed', String(active))
  }
  status('')
}

function navigate() {
  if (busy || location.hash === '#selection' || location.hash === '#model') return
  const value = new URLSearchParams(location.hash.slice(1)).get('seed')
  const seed = readSeed(value)
  display(seed ?? 1000, recent.get(seed))
  if (value !== null && seed === null) status('This link has an invalid seed. Try a whole number from 0 to 4,294,967,295.', true)
}

function lock(active) {
  busy = active
  for (const control of document.querySelectorAll('button, input')) control.disabled = active
  el('generate').textContent = active ? 'Generating…' : 'Generate print'
  el('progress').hidden = !active || !!worker
  el('progress').value = 0
}

function fail(error) {
  console.warn(error)
  worker?.terminate()
  worker = null
  el('random').textContent = 'Random seed'
  lock(false)
  el('cost').textContent = initialCost
  status('Couldn’t draw this seed. Check your connection and try again in a browser with WebAssembly. The studio prints are still available.', true)
}

function receive({data}) {
  if (data.error) return fail(data.error)
  if (data.percent) {
    el('progress').value = data.percent
    return status('Loading model · ' + data.percent + '%')
  }
  el('progress').hidden = true
  if (data.message) return status(data.message)
  const {seed, pixels} = data
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  canvas.getContext('2d').putImageData(new ImageData(pixels,256,256),0,0)
  const src = canvas.toDataURL('image/png')
  recent.delete(seed)
  recent.set(seed, src)
  if (recent.size > 8) recent.delete(recent.keys().next().value)
  el('recent').replaceChildren(...Array.from(recent, ([n, uri]) => tile(n, uri, false)).reverse())
  el('recent').scrollLeft = 0
  el('history').hidden = false
  el('cost').textContent = 'The model is ready. Try another number or choose Surprise me for a random print.'
  el('random').textContent = 'Surprise me'
  lock(false)
  history.replaceState(null, '', '#seed=' + seed)
  display(seed, src)
  status('Drew seed ' + seed + ' on your device.')
}

el('form').addEventListener('submit', event => {
  event.preventDefault()
  if (busy) return
  const seed = readSeed(el('seed').value)
  if (seed === null) {
    status('Enter a whole number from 0 to 4,294,967,295.', true)
    el('seed').focus()
    return
  }
  lock(true)
  status(worker ? 'Drawing seed ' + seed + '…' : 'Loading the model…')
  try {
    worker ??= new Worker(new URL('./worker.mjs', import.meta.url), {type:'module'})
    worker.onerror = fail
    worker.onmessage = receive
    worker.postMessage(seed)
  } catch (error) { fail(error) }
})

el('random').onclick = () => {
  el('seed').value = crypto.getRandomValues(new Uint32Array(1))[0]
  if (worker) el('form').requestSubmit()
  else status('Choose Generate print to draw this seed.')
}

el('copy').onclick = async () => {
  const link = new URL(location.href)
  link.hash = 'seed=' + el('caption').textContent.slice(5)
  try {
    await navigator.clipboard.writeText(link.href)
    status('Seed link copied.')
  } catch {
    window.prompt('Copy this seed link', link.href)
  }
}

try {
  examples = await (await fetch('examples.json')).json()
  el('examples').replaceChildren(...examples.map(n => tile(n, 'examples/' + n + '.webp', true)))
} catch {
  examples = [1000]
  el('examples').textContent = 'The selection didn’t load. Refresh to try again.'
}
window.addEventListener('hashchange', navigate)
navigate()
