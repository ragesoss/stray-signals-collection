// Match the single uint32 seed and Gaussian pairs used by NumPy RandomState.randn.
// Matching the order of each polar pair keeps earlier studio seed numbers usable.
export function latent(seed) {
  if (!Number.isInteger(seed) || seed < 0 || seed > 0xffffffff) throw Error('Invalid seed')
  const state = new Uint32Array(624)
  state[0] = seed
  for (let i = 1; i < state.length; i++) {
    const prev = state[i - 1]
    state[i] = Math.imul(1812433253, prev ^ (prev >>> 30)) + i
  }
  let pos = 624
  function next() {
    if (pos === 624) {
      for (let i = 0; i < 624; i++) {
        const x = (state[i] & 0x80000000) | (state[(i + 1) % 624] & 0x7fffffff)
        state[i] = state[(i + 397) % 624] ^ (x >>> 1) ^ (x & 1 ? 0x9908b0df : 0)
      }
      pos = 0
    }
    let x = state[pos++]
    x ^= x >>> 11
    x ^= (x << 7) & 0x9d2c5680
    x ^= (x << 15) & 0xefc60000
    return (x ^ (x >>> 18)) >>> 0
  }
  const unit = () => ((next() >>> 5) * 67108864 + (next() >>> 6)) / 9007199254740992
  const z = new Float32Array(512)
  for (let i = 0; i < z.length;) {
    const x = 2 * unit() - 1, y = 2 * unit() - 1
    const r = x*x + y*y
    if (r >= 1 || r === 0) continue
    const scale = Math.sqrt(-2 * Math.log(r) / r)
    z[i++] = y * scale
    z[i++] = x * scale
  }
  return z
}
