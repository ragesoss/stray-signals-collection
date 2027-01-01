import {renderer, noise} from './render.mjs'

async function read(file, hash) {
  const r = await fetch(new URL(file,import.meta.url))
  if (!r.ok) throw Error(file+' did not load')
  const bytes = await r.arrayBuffer()
  if (hash) {
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))
    if (Array.from(digest,v=>v.toString(16).padStart(2,'0')).join('') !== hash)
      throw Error('Check the hash for '+file)
  }
  return bytes
}
async function load() {
  const spec = JSON.parse(new TextDecoder().decode(await read('model.json')))
  const [wasm,binary] = await Promise.all(['conv.wasm','weights.bin'].map(f=>read(f,spec.hashes[f])))
  return renderer(wasm,binary,spec)
}
const ready = load()
self.onmessage = async ({data:{z,seed,shape,ink}}) => {
  try {
    const rgb = (await ready)(z ?? noise(seed), shape, ink)
    postMessage({rgb},[rgb.buffer])
  } catch(e) {
    postMessage({error:e.message})
  }
}
