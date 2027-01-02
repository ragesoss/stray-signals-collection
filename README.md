# Far afield

[Make a print with Spindle](https://ragesoss.github.io/stray-signals-collection/spindle/) · [Download Spindle](https://github.com/ragesoss/stray-signals-collection/releases/tag/spindle-v1-8000) · [Explore Far afield](https://ragesoss.github.io/stray-signals-collection/)

Seven fiddle tunes gave us 5,376 drawings. We taught two models to make new prints from them. **Spindle at 8,000 kimg** is the generator we use now.

[![Seed 2043](spindle/examples/2043.webp)](https://ragesoss.github.io/stray-signals-collection/spindle/#seed=2043&kimg=8000) [![Seed 2258](spindle/examples/2258.webp)](https://ragesoss.github.io/stray-signals-collection/spindle/#seed=2258&kimg=8000) [![Seed 2053](spindle/examples/2053.webp)](https://ragesoss.github.io/stray-signals-collection/spindle/#seed=2053&kimg=8000)

Try one of sixteen prints or choose your own seed. Change the shape and ink, save a PNG or copy a link to the settings. The first draw loads about 2.54 MB and runs locally. Browsing the examples loads no model.

Spindle started from random weights and trained on 4,608 original prints. You can use it in commercial projects. The [code is BSD-2-Clause](spindle/LICENSE.txt). Sage Ross dedicated the [weights and calibration to CC0](spindle/NOTICES.md). See the [model card](spindle/MODEL.md) to make a reproducible cover for a written tune, add a live worker or verify the CPU sampler.

Spindle has now seen eight million training images, counting repeat visits. Explore the same seeds in the [1,000 kimg gallery](https://ragesoss.github.io/stray-signals-collection/spindle-1000/) or get the [earlier release](https://github.com/ragesoss/stray-signals-collection/releases/tag/spindle-v1-1000). Links made before the update keep their original prints.

## The first experiment

The galleries below follow our original Harmonium × Kaleidoblot model. A fiddle tune chooses its starting image and changes in the performance can pull that image apart. These older studies keep their original terms.

[![Opening](gan/glitch/thumb/0.webp)](https://ragesoss.github.io/stray-signals-collection/gan/glitch/#walk/0) [![After 4 minutes and 37 seconds](gan/glitch/thumb/6925.webp)](https://ragesoss.github.io/stray-signals-collection/gan/glitch/#walk/6925) [![After 7 minutes and 20 seconds](gan/glitch/thumb/11000.webp)](https://ragesoss.github.io/stray-signals-collection/gan/glitch/#walk/11000)

*Mode Collapse* by Sage Ross at the opening, 4:37 and 7:20. Select a still to follow the performance.

## A cover for a tune

[Move one written note](https://ragesoss.github.io/stray-signals-collection/gan/openings/single.html) or [change a phrase or the entire form](https://ragesoss.github.io/stray-signals-collection/gan/openings/). Sixteen selected inputs are blended according to the written melody. A close match to one of the seven reference tunes draws the input toward its familiar opening. Try disabling that pull to see how much it contributes.

The longer study includes 4,344 trials, including controls and repeated material. Removing four bars moved the cover more than leaving the same bars silent in 152 of 181 comparisons. [Solventless Hop](https://ragesoss.github.io/stray-signals-collection/gan/openings/#solventless-hop/rest-4-9) went the other way in every four-bar window. The single-note comparisons use lossless PNGs. The larger study uses WebP previews with measurements taken on the original PNGs.

[Watch a cover come apart](https://ragesoss.github.io/stray-signals-collection/gan/glitch/) in seventeen stills. The piano arrangement changes over successive passes. We compare it to an unchanged performance on the same clock. A recent departure bends colour and fine lines, while deeper layers remember one turn of the difference signal.

[Try the glitch variations](https://ragesoss.github.io/stray-signals-collection/gan/glitch/#lab/mode-collapse/0/rgb) for a different experiment. Three fiddle tunes share seed 1063. Change how faithfully the player follows the tune, then compare the waveform, spectrum and difference treatments. Both galleries are silent. They load precomputed prints without downloading the model.

## Source prints

[Browse by genre](https://ragesoss.github.io/stray-signals-collection/?by=genre) · [Browse by tune](https://ragesoss.github.io/stray-signals-collection/?by=tune)

Seven original fiddle tunes, eleven bands and two ways of drawing the same performance. Choose a genre or tune, then open a series in Harmonium, Kaleidoblot or both. The times under the prints are minutes and seconds from the start of the performance. Use the left and right arrows to move in time and the up and down arrows to switch drawings.

[Mode Collapse](https://github.com/ragesoss/mode-collapse/tree/81764a810fcbdaa62ebdba099eb80c03ae595389) makes 320 edits to each melody. It gradually releases linked repeats and phrase endings, changes the harmony and lets the players take more liberties. Ambient lasts 32 minutes per tune. The other performances last 16 minutes each. Techno moves between UK garage, bass house, electro house, future bass, trap, dubstep and brostep in one continuous take. Its labels follow the bass and drums through those transitions.

[Stray Signals](https://github.com/ragesoss/stray-signals/tree/bf7d341de42caafbeffb21a7e590c54d1505ddfd/walk) listens to timed musical events. The drawings receive no titles or genre labels. The first print is at 24 seconds. Later samples move up to six seconds either side of a 30-second interval. Both studies use the same times.

The index uses small paired previews. A series loads larger WebPs as you scroll. Choose **Render full size** to draw a print locally from the beginning of its performance. Forward steps within a series can reuse the drawing. Devices and browsers can differ in speed and rasterization. The gallery is silent.

## Learning the prints

[Watch the GAN training run](https://ragesoss.github.io/stray-signals-collection/gan/). One StyleGAN2-ADA model starts from random weights and learns from 2,304 prints by each visualizer. It sees 256 × 256 images without labels. Eleven complete performances, one per genre, stay out of training. The same 48 random inputs return in every snapshot. Follow a single position over time or compare any two stages.

[Revisit the first generator](https://ragesoss.github.io/stray-signals-collection/gan/generate/first.html) for noncommercial research and evaluation. Browse 16 seeds chosen by Sage Ross, enter your own number or try a random one. The first generation loads about 62 MB to run locally. You can save a PNG, share a link to its seed or [download the full-precision generator](https://github.com/ragesoss/stray-signals-collection/releases/tag/far-afield-1000).

## Credits

- Sage Ross composed [Chatbot Psychosis, Cognitive Surrender, Em’s Dash, Mode Collapse, Perplexity Waltz, Shitposter’s Hornpipe and Solventless Hop](https://github.com/ragesoss/mode-collapse/tree/81764a810fcbdaa62ebdba099eb80c03ae595389/tunes), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Mode Collapse arranged, varied and performed them.
- Stray Signals made Harmonium after [Jeff Palmer’s description of his drawing process](https://jpalmer.dev/2022/07/harmonium/).
- Kaleidoblot adapts [Akshay Nair’s six original films](https://ediblemonad.dev/creative-coding/kaleidoblot) and [source](https://git.ediblemonad.dev/art-playground-love/tree/art/kaleidoscope?id=0b30f1d0e66e3019f94b929cf1a2f54d788e108f) for musical performance.
- The browser renderer includes code from [Stray Signals](stray-signals-license.txt) and adaptations of Akshay Nair’s Kaleidoblot, Entropy and Flow under the [MIT notice](kaleidoblot-license.txt).
- The first generator uses [NVIDIA StyleGAN2](gan/generate/nvidia-license.txt) for noncommercial research and evaluation. Its browser version uses [ONNX Runtime Web](gan/generate/runtime/LICENSE) and its [third-party components](gan/generate/runtime/ThirdPartyNotices.txt).
