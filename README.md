<div align="center">

# Sagrada Família

**What happens when you give DeepSeek the actual building instructions?**

[Run the original test](https://sagrada-bricks.vercel.app/) · [Open Atelier](https://sagrada-bricks.vercel.app/atelier.html) · [Watch the film](https://github.com/thatsavant/sagrada-bricks/releases/download/v1.1.0/Sagrada-Atelier-X.mp4)

[![Atelier lighting on DeepSeek’s completed model](media/atelier270.jpg)](https://sagrada-bricks.vercel.app/atelier.html)

**12,060 virtual pieces &nbsp; · &nbsp; 255 generated steps &nbsp; · &nbsp; 8 chapters &nbsp; · &nbsp; 1 offline HTML file per edition**

</div>

## The experiment

Spencer supplied DeepSeek with building instructions for LEGO Architecture Sagrada Família 21065 and asked for an interactive browser build. Open the [original output](index.html) to see what came back. You can move through construction, separate the modules, look down the nave, knock out a section and rebuild the entire basilica. The original file is **743,662 bytes** including its 3D engine.

The reference available for review was a 356-page PDF of **Book 1**. It opens with the apse and reaches printed step 184. The browser model extends through the Glory façade. Its JavaScript generates its own chapters, placements and step boundaries. The file contains no trace that maps each virtual brick back to a printed step. The precise checkpoint, original prompt transcript and coverage of other booklets are undocumented. The PDF is excluded from this repository.

**The number 12,060 is an input to the generator.** The interesting result is how much interactive structure DeepSeek built around that constraint. A matching total alone cannot establish an exact inventory, physically valid connections or a page-by-page reconstruction.

| DeepSeek original | Astra Atelier |
|:---:|:---:|
| [![Original in golden light](media/270.jpg)](https://sagrada-bricks.vercel.app/) | [![Atelier in studio lighting](media/atelier720.jpg)](https://sagrada-bricks.vercel.app/atelier.html) |
| [Original HTML](index.html) · [Original film](https://github.com/thatsavant/sagrada-bricks/releases/download/v1.0.0/Sagrada-Familia-X.mp4) | [Standalone edition](atelier.html) · [Presentation source](build.cjs) |

Atelier is a separate Astra rendering pass over the original program. It changes lighting, framing, interface styling and postprocessing. Both editions produce identical serialized piece and step records in the browser test below. The hero image and new film show Atelier.

## Try it in 60 seconds

1. Press **R** in Build, then **Space**. Scrub toward chapter four and switch to **Nave**. Toggle **Cutaway roof** to examine the columns.
2. Choose **Finish build** and **Aerial**. Toggle **Exploded modules** to follow the relationship between the two lateral façades and the central towers.
3. Return to **Hero**, press **4** for night and orbit past the glass. In Atelier, **H** hides the interface for a clean view. Press **H** again to return.
4. Press **D**. Click a tower to remove nearby pieces, then use **Collapse**. Press **R** to restore the structure.

| Input | Build | Destroy |
| --- | --- | --- |
| Drag / wheel | Orbit / zoom | Orbit / zoom |
| Space | Play or pause | — |
| ← / → | Previous or next step | — |
| R | Clear | Rebuild |
| D | Enter Destroy | Return to Build |
| 1 / 2 / 3 / 4 | Golden hour (Studio in Atelier) / Midday / Dusk / Night | Same |
| ? | Controls | Controls |

Other camera positions include Glory, Nativity, Passion, Apse and Towers. [Open a still starting view](https://sagrada-bricks.vercel.app/atelier.html?skipintro=1&orbit=0&labels=1) with the opening sequence and auto-orbit disabled and landmarks enabled.

| Stained glass at night | Collapse in progress |
|:---:|:---:|
| ![Night pass across the stained-glass façade](media/atelier315.jpg) | ![Towers coming apart during the collapse](media/atelier540.jpg) |

## How the model is built

The original is a bundled, minified program. Search for `Rs=[` to find chapter metadata, `function Gu(` for the assembly compiler and `_buildModel(){` for the renderer. The following counts come from the running program. Step numbers here start at one.

| Chapter | Steps | Core | Details used / available | Total |
| --- | ---: | ---: | ---: | ---: |
| Apse & Crypt | 1–30 | 1,197 | 16 / 203 | 1,213 |
| Nativity Façade | 31–63 | 1,866 | 26 / 302 | 1,892 |
| Passion Façade | 64–97 | 1,841 | 25 / 168 | 1,866 |
| Naves & Forest Columns | 98–129 | 1,567 | 22 / 476 | 1,589 |
| Central Tower Bases | 130–159 | 1,247 | 17 / 248 | 1,264 |
| Sacristies & Cloisters | 160–189 | 1,784 | 24 / 408 | 1,808 |
| Towers of Jesus, Mary & the Evangelists | 190–221 | 1,014 | 14 / 323 | 1,028 |
| Glory Façade & Completion | 222–255 | 1,381 | 19 / 314 | 1,400 |
| **Total** | **255** | **11,897** | **163 / 2,442** | **12,060** |

### From procedural geometry to an ordered timeline

1. Eight chapter builders emit core records and pools of optional details. A record holds chapter, module, phase, sequence, shape, finish, color, position, quaternion, scale, dimensions and optional metadata.
2. The compiler multiplies each chapter’s fraction of the core count by 12,060, floors each value and assigns leftover slots by descending fractional remainder. It samples details at evenly spaced midpoints in the chapter’s reserve pool.
3. Core and selected records are sorted by phase and sequence, then assigned contiguous IDs. For a chapter with *N* pieces the maximum batch size is `max(22, ceil(N / 28))`. Each nonempty phase is split into enough roughly equal batches to respect that limit. A step stores its IDs and inclusive first and last positions.
4. A 16-bit lookup maps IDs to steps. The player advances a fractional accumulator at **78 pieces per second** times 0.5, 1, 2 or 4. At 1× the ideal timeline lasts about 155 seconds. The intro uses its own accelerated sequence. Pieces scale in with cubic easing, a small overshoot and a falling vertical offset.

### Rendering and interaction

- **Geometry.** Three.js caches **203 shapes** and groups instances by finish and shape into **228 batches**. Each runtime record retains its mesh slot, rest transform, color and module offset. A second lookup connects timeline IDs to the grouped instances. Batch count is distinct from total GPU draw calls across shadows and postprocessing.
- **Materials.** Clear-coated plastic, metallic accents and five emissive glass finishes share per-instance color data. A procedural sky supplies a prefiltered environment. Hemisphere, directional and interior lights illuminate the scene. The key light uses a 2,048² shadow map.
- **Frame pipeline.** A perspective camera uses near and far planes of 0.5 and 1,600 scene units. The composer renders to a half-float target with up to four samples, applies bloom and runs an output pass. Pixel ratio is capped at 2, or 1.6 below 800 CSS pixels. The simulation caps a single frame delta at 100 ms.
- **Atelier.** [build.cjs](build.cjs) verifies the original SHA-256 before injecting its own setup. It creates a 2,048² canvas floor with 360 brass divisions, retunes clearcoat and lights, and adds a depth pass before bloom. The shader reconstructs view depth and compares 12 opposing sample pairs with increasing radii to darken creases. A depth fade blends the studio background into the floor. Screen-space shading can miss hidden surfaces or produce fine noise at edges.
- **Inspection.** The exploded view interpolates eight module offsets over about 0.85 seconds. Cutaway and landmark controls expose the interior and chapter locations. Orbit controls support damping, zoom and camera transitions.

### What happens when a tower falls

A local hit gathers standing pieces within **6.6 scene units**. Full collapse orders pieces by descending height and schedules randomized outward kicks with shorter delays at the top. Each falling piece tracks linear velocity, angular velocity, displacement and a rotation quaternion.

Gravity is 34 scene units/s². The integrator subdivides each update into intervals no longer than 22 ms. Hard impacts retain 26% of vertical speed on rebound and damp lateral and angular motion. Settled debris contributes to a **44 × 34 height field** with 1.5-unit cells. This approximates a rubble pile without testing every pair of pieces. Intersections and unsupported fragments are possible. Rebuild uses the stored rest poses. A pool of 1,100 dust particles, light flashes, shake and synthesized Web Audio effects supply impact feedback.

## Run, reproduce and audit

Download either HTML file from [Releases](https://github.com/thatsavant/sagrada-bricks/releases) and open it in a WebGL 2 browser. No server, install, PDF, network connection or media folder is required for playback. Enable hardware acceleration for best results.

From the repository root, use Node.js to regenerate Atelier. Only the browser checks need Playwright Core and an installed Chrome browser.

```sh
node build.cjs
npm install --no-save --package-lock=false playwright-core@1.66.1
node verify.cjs
```

[verify.cjs](verify.cjs) opens each local file in offline Chrome, rejects HTTP requests, checks that all 255 steps cover every ID in order exactly once and compares the serialized piece and step arrays. It exercises night mode, collapse, rebuild, reset and single-step navigation. Atelier also gets a cinema toggle and viewport resize check. Both passed on the release machine. This test does not measure physical accuracy, frame rate or every mobile layout.

| Release check | SHA-256 |
| --- | --- |
| Original HTML bytes | `a9b47111c8eb62758158f243950148a5cd73277d73cd655858540fa23f0fef41` |
| Serialized pieces and steps in both editions | `88706e6284375206a6818f5872a400f833dd242f2faf520310629a3b8092dee0` |

To inspect the live state in browser developer tools, run the following.

```js
const { model, world, snapshot } = window.__sagrada
console.log(snapshot())
console.table(model.chapters.map(c => ({
  chapter: c.title, core: c.coreCount, details: c.reserveUsed, total: c.pieceCount
})))
console.log(world.geoCache.size, world.buckets.size)
```

## Recreate the film

[render.cjs](film/render.cjs) drives the Atelier canvas in offline Chrome for 765 frames at 30 fps. The camera moves from the apse to a full reveal, then cuts to the night façade and upper towers. Collapse starts at 16.7 seconds and rebuild at 21 seconds. [score.cjs](film/score.cjs) synthesizes a separate stereo score and percussive brick sounds. Random impacts and audio variation make each take slightly different.

With Chrome and an FFmpeg executable on PATH, run these commands from the repository root. The renderer uses the npm FFmpeg binary for the video stream. The final command muxes the soundtrack.

```sh
npm install --no-save --package-lock=false playwright-core@1.66.1 @ffmpeg-installer/ffmpeg@1.1.0
node film/render.cjs
node film/score.cjs
ffmpeg -i film/atelier.mp4 -f f32le -ar 48000 -ac 2 -i film/br.pcm -af "volume=2dB,alimiter=limit=0.93,afade=t=out:st=24:d=1.5" -c:v copy -c:a aac -b:a 224k -movflags +faststart Sagrada-Atelier-X.mp4
```

The release film is 25.5 seconds, 1920 × 1080, H.264 with 48 kHz stereo AAC. Its scripted camera, accelerated construction and soundtrack are editorial additions.

---

Independent fan experiment. LEGO is a trademark of the LEGO Group. This project is unaffiliated with the LEGO Group.
