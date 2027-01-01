// CPU inference. Use inside a dedicated worker so its fixed memory dies with it.
export function noise(seed) {
  if (!Number.isInteger(seed) || seed < 0 || seed > 0xffffffff) throw RangeError('Expected uint32 seed')
  const uniform = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) + .5) / 4294967296
  for (let i=0; i<8; i++) uniform()
  const z = new Float32Array(128)
  for (let i=0; i<128; i+=2) {
    const r = Math.sqrt(-2 * Math.log(uniform())), t = 2 * Math.PI * uniform()
    z[i] = r * Math.cos(t)
    z[i+1] = r * Math.sin(t)
  }
  return z
}

function dense(x, weights, out) {
  for (let i=0, k=0; i<out.length; i++) {
    let v = weights.bias[i]
    for (let j=0; j<x.length; j++) v += x[j] * weights.kernel[k++]
    out[i] = v
  }
}

export async function renderer(wasm, binary, spec) {
  const {instance:{exports:{memory,conv,__heap_base}}} = await WebAssembly.instantiate(wasm)
  let offset = Math.ceil(__heap_base.value/16)*16
  function allocate(n) {
    const v = new Float32Array(memory.buffer, offset, n)
    offset += n*4
    return v
  }
  const data = allocate(binary.byteLength/4)
  data.set(new Float32Array(binary))
  const layers = spec.layers.map(({kernel:[a,b],bias:[c,d],...other}) =>
    ({...other, kernel:data.subarray(a,b),bias:data.subarray(c,d)}))
  const [start, skip, ...blocks] = layers
  const values = [allocate(256*256*16), allocate(256*256*16)]
  const changed = allocate(Math.max(...blocks.filter(b=>b.edit).map(b=>b.kernel.length)))
  const bias = allocate(128)
  const means = new Float32Array(128), extra = new Float32Array(skip.bias.length)
  return function draw(z, shape=0, ink=0) {
    if (z.length!==128 || ![...z, shape, ink].every(Number.isFinite)) throw RangeError('Bad input')
    let [x,y] = values
    const first = x.subarray(0,start.bias.length)
    dense(z,start,first)
    for (let i=0; i<first.length; i++) first[i] = Math.max(first[i],.2*first[i])
    let next = 0
    for (const layer of blocks) {
      const {size, inputs, outputs, edit, kernel, rgb} = layer
      const amount = edit === 'shape' ? shape : edit === 'ink' ? ink : 0
      if (amount) {
        for (let i=0; i<kernel.length; i++) {
          const j = i + (Math.floor(i/outputs)%inputs ? -1 : inputs-1)*outputs
          changed[i] = kernel[i] + amount*kernel[j]
        }
      }
      bias.set(layer.bias)
      if (!rgb && size >= 64)
        for (let i=0; i<outputs; i++) bias[i] += extra[next++]
      conv(x.byteOffset,y.byteOffset,(amount ? changed : kernel).byteOffset,bias.byteOffset,
           size,inputs,outputs,rgb ? 1 : 2)
      const swap = x
      x = y
      y = swap
      if (size === 8) {
        means.fill(0)
        for (let i=0; i<64*outputs; i++) means[i%outputs] += x[i]/64
        dense(means,skip,extra)
      }
      if (size === 16) {
        for (let i=0; i<128*outputs; i++) {
          const j = (255-Math.floor(i/outputs))*outputs+i%outputs
          const a = x[i], b = x[j]
          x[i] = .7*a + .3*b
          x[j] = .7*b + .3*a
        }
      }
    }
    const result = new Uint8Array(256*256*3)
    for (let i=0; i<65536; i++)
      for (let j=0; j<3; j++) result[i*3+j] = Math.round(127.5*(1+Math.tanh(x[i*4+j])))
    return result
  }
}
