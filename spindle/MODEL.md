# Spindle v1 · 8,000 kimg

**Far afield · 1 January 2027.** [Try a print](https://ragesoss.github.io/stray-signals-collection/spindle/) · [Download the complete generator](https://github.com/ragesoss/stray-signals-collection/releases/download/spindle-v1-8000/spindle-v1-8000.zip) · [Terms and credits](NOTICES.md)

Spindle makes abstract cover art from a seed. A separate score mapping supplies a vector for a written tune. Start with a still. Hosts can optionally let a listener open a worker and follow a changing performance. Original software is BSD-2-Clause. The weights and calibration are CC0 1.0. The first Far afield release retains its own terms.

## Provenance and limits

This is the moving average at 8,000,000 real presentations (500,000
optimizer steps per network) in a single independent run. The 631,803-parameter
generator started from random seed 27. It uses ordinary convolutions, nearest
upsampling, partial half-turn symmetry, additive skips and fixed inference
statistics. See `run.json` in the ZIP for the frozen far-afield/1 manifest, training source
hashes, seed and hardware, and `model.json` for the full checkpoint hash.

4,608 unlabelled 256 px RGB prints from 66 performances of seven tunes drove
training, half from each study. The other 768 prints from eleven performances
were held out. Sixteen seeds selected at 320 kimg were measured again at this checkpoint.
Pair these weights with their own calibration. Two new tunes were used only for evaluation.

All 384 consecutive seeds from 2000 through 2383 gave distinct images.
None matched a source exactly. 73 had a close generated
neighbour and 49 a close training neighbour at absolute
layout correlation ≥ 0.80. Repeated layouts warrant individual review.
Across nine tunes, the median one-semitone change was
1.27 per channel out of 255. In the largest case, one semitone changed a
cover by 33.36. The closest two different tunes were 23.41 apart. The short silent desktop trial in `browser.json`
does not establish audio continuity under real device loads. Keep a still available.

### Moving from 1,000 kimg

The [previous Spindle release](https://github.com/ragesoss/stray-signals-collection/releases/tag/spindle-v1-1000) uses the same seed and score interfaces. The generator continued training on the original split. Replace the weights, manifest and profiles together. Each version gives different pixels for the same seed. Keep earlier weights or the finished PNG to reproduce a prior cover. The [archived gallery](https://ragesoss.github.io/stray-signals-collection/spindle-1000/) still runs the earlier model.

The 8,000 kimg model often draws concentric forms and fine line work. In the same 384 seeds, the earlier model had 35 close generated neighbours and 36 close training neighbours by the same test. Check individual outputs for repeated layouts and resemblance to sources. A layout match does not imply identical detail or colour.

### Browser observations

The eight assets total 2,540,684 bytes. On the training desktop, a local headless Chromium 148 worker drew its first print in 118 ms. The process tree peaked 42.5 MiB above its baseline and remained 35.5–39.2 MiB above while active. Terminating each of three workers left 24.6–26.7 MiB above baseline at the measurement times. Browser reclamation can lag. No audio-clock gaps or reported underruns occurred in the 21-second silent test with an update every six seconds. Network transfer, physical devices and long sessions can behave differently.

## Draw and verify

Run inside the extracted folder. Use a fresh Python 3.13 environment on Linux with a CPU build of PyTorch. The tested training machine used PyTorch 2.6.0+cu124 with the sampler on CPU.

```sh
sha256sum -c SHA256SUMS
node check.mjs .
python3 -m venv .venv
. .venv/bin/activate
python -m pip install torch==2.6.0 --index-url https://download.pytorch.org/whl/cpu
python -m pip install numpy==2.3.5 pillow==12.1.1 safetensors==0.6.2 packaging==25.0
python generator.py spindle.safetensors 2043 teal.png
python generator.py spindle.safetensors 2043 variation.png --shape .35 --ink -.45
```

To recompile the freestanding SIMD kernel using Clang and wasm-ld 21.1.8, use the following command. If you modify the binary, update its SHA-256 in `model.json` before running the worker.

```sh
clang-21 --target=wasm32 -O3 -msimd128 -nostdlib -ffreestanding -Wl,--no-entry,--export=__heap_base,--initial-memory=16777216,--strip-all conv.c -o conv.wasm
```

For the CPU version of a written cover, pass a float32 row from `opening` to the network. For the matched opening fixture, run the following in the same directory.

```python
import json
from pathlib import Path
import torch
from PIL import Image
from generator import load, pixels

row = json.loads(Path("cases.json").read_text())[5]
with torch.inference_mode():
    net = load("spindle.safetensors")
    rgb = pixels(net(torch.tensor([row["z"]], dtype=torch.float32)))[0]
    Image.fromarray(rgb).save("opening.png")
```

## Browser rendering

Serve the extracted files on localhost or HTTPS, with ES modules as JavaScript. For live rendering, keep one worker per active cover and send the next draw after the previous result. The host can provide `{seed}` or `{z, shape, ink}`. Call `terminate()` when done. No audio context, player, external requests or pretrained features are needed.

```js
// Called after opt-in. The canonical score comes from the host.
async function openCover(canonical) {
  const {opening, Memory} = await import('./melody.mjs')
  const json = async file => (await fetch(new URL(file, import.meta.url))).json()
  const z = opening(canonical, await json('./profiles.json'))
  const memory = new Memory(384, await json('./bends.json'))
  const worker = new Worker(new URL('./worker.mjs', import.meta.url), {type:'module'})
  function draw() {
    return new Promise((resolve,reject) => {
      worker.onerror = e => reject(Error(e.message))
      worker.onmessage = ({data}) => data.error ? reject(Error(data.error)) : resolve(data.rgb)
      worker.postMessage({z,...memory.bends()})
    })
  }
  return {draw, memory, dispose:()=>worker.terminate()}
}

// Place this module alongside the worker. Pass in the host’s canonical score.
async function openingPNG(canonical) {
  const cover = await openCover(canonical)
  try {
    const rgb = await cover.draw()
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 256
    const ctx = canvas.getContext('2d')
    const image = ctx.createImageData(256,256)
    for (let i=0, j=0; i<rgb.length; i+=3, j+=4) {
      image.data.set(rgb.subarray(i,i+3), j)
      image.data[j+3] = 255
    }
    ctx.putImageData(image,0,0)
    return await new Promise((resolve,reject) => canvas.toBlob(
      blob => blob ? resolve(blob) : reject(Error('PNG encoding failed')), 'image/png'))
  } finally { cover.dispose() }
}
```

`await cover.draw()` yields a Uint8Array of 256 × 256 × 3 RGB bytes in row order. For a still, write those pixels to a canvas with alpha 255, export a PNG and dispose in a finally block. Serve only the PNG for zero model requests. The eight active browser assets are `worker.mjs`, `render.mjs`, `melody.mjs`, `model.json`, `profiles.json`, `bends.json`, `weights.bin` and `conv.wasm`. Keep LICENSE.txt and NOTICES.md with the software. The worker checks the binary hashes against the colocated manifest. Verify the whole package separately.

## Input and edits

- Use integers 0 through 4,294,967,295. Advance a 32-bit linear congruential generator with multiplier 1664525 and increment 1013904223. Discard eight outputs. Use (state + 0.5) / 2³², Box–Muller cosine then sine, 64 pairs, float32. No per-layer noise or truncation.
- A score has `{beats,notes}`, with onset-ordered `[beat,duration,cents]` triples including any negative pickup. Supply the canonical written edition before arrangement changes. Relative pitch, duration and rhythm determine the result. No title, key, band or stored tune catalogue enters it.
- The 16 profiles measure vertical absolute differences, contrast, chroma, negative half-turn error and brightness. A soft blend pairs these with density, jumps, pitch spread, direction changes and duration variation. The relative pitch contour is integrated into 128 bins, permuted and signed. Combine 0.70 parts normalized blend and 0.72 parts normalized contour, then scale to unit RMS. Calibration is edition-specific.
- `memory.put(slot, difference)` replaces a position in one loop, including zeros for faithful positions. Supply a value in [0,1]. The proof uses 384 positions per 38.4 s pass, comparing heard melody spans with the original in completed 100 ms windows. On a different timeline use the corresponding host beat positions. The 32 px shape control uses position-weighted history with gain +1.35. The 256 px ink control combines RMS history with the last ten slots at gain −1.25. Both change the corresponding 3 × 3 kernel by adding a copy rotated one **input channel**, multiplied by the requested scalar. Always start from the unedited tensor. A written turn restores zero. Fixed inputs recover identical pixels with the same renderer and batch geometry.
- `cases.json` supplies ten input vectors and parameters with raw expected RGB files. The first five include both uint32 limits, each isolated bend and reset. The remaining five follow the Mode Collapse opening, first change, 4:37, 7:20 and written return. Float accumulation, hardware or batch size can move individual channel values. The test allows one level per channel and mean error under 0.01.
