// The host supplies the written line including pickups, in beats and cents.
// No catalogue lookup. Relative pitches are anchored before floating-point sums.
import {noise} from './render.mjs'

const mean = a => a.reduce((x,y)=>x+y,0)/a.length
const rms = a => Math.sqrt(mean(a.map(x=>x*x)))
function unit(a) {
  const scale = rms(a) || 1
  return a.map(x=>x/scale)
}

export function opening({beats,notes}, bank) {
  if (!(Number.isFinite(beats) && beats>0 && notes?.length) ||
      !notes.every(([t,d,p])=>[t,d,p].every(Number.isFinite) && t<beats && d>0))
    throw RangeError('Expected a nonempty written line')
  const from = Math.min(0,notes[0][0])
  const step = (beats-from)/128
  const pitch = notes.map(n=>(n[2]-notes[0][2])/100)
  const centre = mean(pitch)
  const lengths = notes.map(n=>n[1])
  const average = mean(lengths)
  const leap = pitch.slice(1).map((p,i)=>p-pitch[i])
  const turns = leap.slice(1).filter((d,i)=>d*leap[i]<0).length
  const properties = [
    (notes.length/beats-1.45)/.55,
    ((mean(leap.map(Math.abs)) || 0)-2.6)/1.1,
    (rms(pitch.map(p=>p-centre))-4.5)/1.8,
    (turns/Math.max(1,leap.length)-.38)/.18,
    (rms(lengths.map(d=>d-average))/average-.85)/.55,
  ].map(x=>Math.tanh(x))
  const weights = bank.standardized.map(v=>
    Math.exp(-.42*v.reduce((s,x,i)=>s+(x-properties[i])**2,0)))
  const anchors = bank.seeds.map(noise)
  const mix = unit(Array.from({length:128},(_,k)=>weights.reduce((s,w,i)=>s+w*anchors[i][k],0)))

  // Integrate each sounding span against a uniform beat grid. A rest has zero mass.
  const line = Array(128).fill(0)
  notes.forEach(([t,d],i)=>{
    const a=(t-from)/step, b=Math.min(128,(t+d-from)/step)
    for (let j=Math.max(0,Math.floor(a)); j<b; j++) {
      const share = Math.min(b,j+1)-Math.max(a,j)
      line[j] += share*Math.tanh((pitch[i]-centre)/6)
    }
  })
  const contour = unit(line)
  const signs = noise(104729)
  const z = mix.map((x,i)=>.7*x+.72*Math.sign(signs[i])*contour[(i*53)%128])
  return Float32Array.from(unit(z))
}

// Replace each position when it comes around again. An identical edited pass
// repeats exactly. A complete written pass evicts all prior edits.
export class Memory {
  constructor(slots, {shape,ink}) {
    this.history = new Float32Array(slots)
    this.shape = shape
    this.ink = ink
  }
  put(index, change) {
    this.history[index] = Math.min(1, Math.max(0, change))
    this.last = index
  }
  bends() {
    const h = this.history
    let energy=0, trace=0
    for (let i=0; i<h.length; i++) {
      energy += h[i]**2
      trace += h[i]*(1+.5*Math.sin(2*Math.PI*i/h.length))
    }
    let recent=0
    for (let j=0; j<10; j++) recent+=h[((this.last ?? 0)-j+h.length*10)%h.length]/10
    return {shape:this.shape*trace/h.length,
            ink:this.ink*(.7*Math.sqrt(energy/h.length)+.3*recent)}
  }
}
