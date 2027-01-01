import * as ort from './runtime/ort.wasm.min.mjs'
import { latent } from './seed.mjs'

ort.env.wasm.numThreads = 1
ort.env.wasm.wasmPaths = new URL('./runtime/', import.meta.url).href
const sha = 'd2988e22ef1bb11f610a355b197366e0e6f60c4b1042525858a741e2c26024ea'
let session

async function load() {
  const response = await fetch('./far-afield-1000.onnx', {cache:'force-cache'})
  if (!response.ok) throw Error('The model download failed.')
  const bytes = new Uint8Array(51076727)
  const reader = response.body.getReader()
  let count = 0, percent = 0
  for (;;) {
    const {value, done} = await reader.read()
    if (done) break
    bytes.set(value, count)
    count += value.length
    const progress = Math.floor(100 * count / bytes.length)
    if (progress !== percent) postMessage({percent: progress})
    percent = progress
  }
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))
  if (count !== bytes.length || Array.from(digest, n=>n.toString(16).padStart(2,'0')).join('') !== sha)
    throw Error('Incomplete or incorrect model download.')
  postMessage({message:'Preparing the generator…'})
  return ort.InferenceSession.create(bytes, {executionProviders:['wasm']})
}

self.onmessage = async ({data:seed}) => {
  try {
    session ??= await load()
    postMessage({message:'Drawing seed '+seed+'…'})
    const z = new ort.Tensor('float32', latent(seed), [1,512])
    const {rgb} = await session.run({z})
    const pixels = new Uint8ClampedArray(256*256*4)
    const values = rgb.data
    for (let i = 0; i < 65536; i++) {
      for (let c=0; c<3; c++) {
        const value = values[i + c*65536]
        if (!Number.isFinite(value)) throw Error('Invalid model output.')
        pixels[i*4+c] = Math.floor(127.5*value + 128)
      }
      pixels[i*4+3] = 255
    }
    rgb.dispose()
    z.dispose()
    postMessage({seed, pixels}, [pixels.buffer])
  } catch (err) {
    postMessage({error: String(err.message || err)})
  }
}
