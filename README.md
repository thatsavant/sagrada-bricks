<div align="center">

# Sagrada Família

**DeepSeek vs. Astra 6.3 Ultra · A rendering comparison**

We used DeepSeek’s latest checkpoint at the time of the build. We gave it the actual instructions for LEGO Architecture Sagrada Família. It built an interactive 3D model in one offline HTML file. Then we asked Astra 6.3 in Ultra mode to give **that same model** a new visual treatment. We call that edition **Atelier**.

[Explore the DeepSeek original](https://sagrada-bricks.vercel.app/) · [Explore Atelier](https://sagrada-bricks.vercel.app/atelier.html) · [Watch the Atelier film](https://github.com/thatsavant/sagrada-bricks/releases/download/v1.1.0/Sagrada-Atelier-X.mp4)

**One DeepSeek model &nbsp; · &nbsp; 12,060 virtual pieces &nbsp; · &nbsp; 255 steps &nbsp; · &nbsp; Two presentations**

</div>

## Watch the synchronized build

[![The same 12,060 pieces seen in the DeepSeek original and Astra Atelier](media/comparison.jpg)](https://github.com/thatsavant/sagrada-bricks/releases/download/v1.1.0/Sagrada-Comparison-X.mp4)

[Download the 30-second film](https://github.com/thatsavant/sagrada-bricks/releases/download/v1.1.0/Sagrada-Comparison-X.mp4) · [Full-resolution split view](media/comparison.jpg)

| Time | What to watch |
| --- | --- |
| 0:00–0:03 | Atelier opens on the completed basilica. Look at the light along the spires. |
| 0:03–0:06 | We return to DeepSeek’s original. The base and apse establish the first construction stage. |
| 0:06–0:16 | Both editions assemble on a shared clock. The counters show how many pieces have entered the scene and which generated step they belong to. |
| 0:16–0:21 | A moving wipe crosses the stained glass. Follow a single column as the lighting changes around it. |
| 0:21–0:24 | The camera climbs past the upper towers in Atelier’s night setting. |
| 0:24–0:27 | Compare the night views side by side, especially the edges of the towers and the light on the ground. |
| 0:27–0:30 | The Atelier orbit returns to the opening angle. |

The two views come from separate running copies of the original and Atelier HTML files. Before recording, [the capture script](film/compare.cjs) compares their complete piece and step arrays. It advances both simulations at 1/30 second per frame, checks each assembly cursor and applies one camera path. The split uses equal center crops. The wipe composites corresponding pixels from both full frames.


## Same camera, same build

| DeepSeek · Original | Astra 6.3 Ultra · Atelier |
|:---:|:---:|
| [![Original golden-hour lighting and long shadows](media/index-golden.jpg)](media/index-golden.jpg) | [![Atelier studio lighting and brass display surface](media/atelier-golden.jpg)](media/atelier-golden.jpg) |
| **Golden hour** | **Studio** |
| [![DeepSeek night view with glowing stained glass](media/index-night.jpg)](media/index-night.jpg) | [![Atelier night view with brighter tower edges](media/atelier-night.jpg)](media/atelier-night.jpg) |
| **Night** | **Night** |
| [Original HTML](index.html) · [Original film](https://github.com/thatsavant/sagrada-bricks/releases/download/v1.0.0/Sagrada-Familia-X.mp4) | [Atelier HTML](atelier.html) · [Rendering changes](build.cjs) |

We locked the camera, projection, resolution and assembly state for all four captures. Click any image to inspect the full 1280 × 720 frame. The top row compares each edition’s first lighting preset. The bottom row shows how each handles the same night scene. Look at the gaps between the spires, the edges of the white finials and the pool of light around the base.

## Who built what?

**DeepSeek built the basilica in both columns.** Its original program generates the pieces, assembles the chapters, handles interaction and simulates demolition. We preserved [the original file](index.html) byte-for-byte. Atelier starts with that file and applies [a separate presentation layer](build.cjs) to its existing Three.js renderer.

| Layer | DeepSeek original | Astra 6.3 Ultra · Atelier |
| --- | --- | --- |
| Geometry and assembly | Procedural model and step generator | Same generator, identical piece and step records |
| Interaction | Build, cutaway, exploded view, demolition and rebuild | Same mechanics with a cinema toggle |
| Lighting | Golden hour, Midday, Dusk and Night | Studio replaces Golden hour, with revised lighting and materials |
| Ground and depth | Tiled ground, cast shadows and contact shadow | Brass-inlaid display surface and depth-based shading in creases |
| Camera and interface | Original Hero view and landmark labels | Revised Hero framing, restyled controls and labels off by default |

This comparison asks how much the presentation can change while the architecture stays fixed. Only DeepSeek took the original construction task. “Ultra” describes the Astra setting we used for the visual pass. We did not record a version ID for the DeepSeek checkpoint.

## Rendering benchmark

We ran both offline files on the same **AMD Radeon RX 9060 XT** using headless Chrome 159.0.8154.112 and ANGLE over Direct3D 11. The timings measure browser rendering work on this machine. We did not record generation time, token usage or inference cost for either model.

| Metric | DeepSeek original | Astra 6.3 Ultra · Atelier |
| --- | ---: | ---: |
| Model setting | Latest checkpoint at build time | Astra 6.3 · Ultra mode |
| Standalone HTML | 743,662 bytes | 748,817 bytes |
| Virtual pieces / steps | 12,060 / 255 | 12,060 / 255 |
| Cached shapes / instance batches | 203 / 228 | 203 / 228 |
| Piece and step records | Reference | Exact SHA-256 match |
| Median frame time | 4.8 ms | 4.7 ms |
| 95th percentile frame time | 5.8 ms | 5.6 ms |
| Measured frames | 192 | 192 |

**Atelier added 5,155 bytes (0.69%).** The median difference was only 0.1 ms. We consider the two results comparable on this setup. A larger hardware sample would be needed to claim a consistent speed advantage.

<details>
<summary><strong>Method, raw samples and reproduction</strong></summary>

| Mean frame time by run | DeepSeek original | Astra 6.3 Ultra · Atelier |
| --- | ---: | ---: |
| Run 1 | 4.82 ms | 4.74 ms |
| Run 2 | 4.94 ms | 4.81 ms |
| Run 3 | 4.85 ms | 4.75 ms |
| Run 4 | 4.89 ms | 4.86 ms |

- We ran four fresh pages per edition in the order A–B–B–A, B–A–A–B. A is the original and B is Atelier. Each page rendered 16 warm-up frames followed by 48 timed frames at 1280 × 720 and device pixel ratio 1.
- We used the completed model, the first lighting preset, no labels and a scripted camera arc. The night captures are visual comparisons only.
- Each sample includes camera placement, rendering and a one-pixel WebGL readback to wait for the result. We pooled the samples per edition and used the middle pair for the median and nearest rank for p95. This excludes loading, assembly updates, browser compositing and display refresh. It does not predict gameplay FPS.
- [Raw measurements](benchmark.json) · [Benchmark script](benchmark.cjs) · [Model identity and interaction tests](verify.cjs)

After installing the dependencies in [Run, reproduce and audit](#run-reproduce-and-audit), run `node benchmark.cjs` from the repository root. It replaces the local benchmark JSON and all four comparison images. Save any custom results before rerunning.

</details>

## What the instructions establish

We reviewed a 356-page PDF of **Book 1** for LEGO Architecture set 21065. It opens with the apse and reaches printed step 184. DeepSeek’s browser model extends through the Glory façade and generates its own 255 steps. The original prompt transcript and coverage of other booklets are undocumented. We excluded the PDF from this repository.

**12,060 is a target in the code.** The generator creates 11,897 core pieces and selects 163 additional details. Our comparison verifies that both editions use the same records. Verifying every part, connection and printed step against the physical set would require a separate audit.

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

## Recreate the films

### Synchronized comparison

For the 4:3 comparison cut, use the same Chrome and Playwright setup as the browser tests, plus FFmpeg on PATH with libx264 and AAC. Run these commands from the repository root.

```sh
node film/compare.cjs
node film/compare-score.cjs
ffmpeg -i film/picture.mp4 -f s16le -ar 48000 -ac 2 -i film/compare.pcm -c:v copy -c:a aac -b:a 224k -movflags +faststart Sagrada-Comparison-X.mp4
```

The result is 900 frames at 1440 × 1080, 30 fps. [The original score](film/compare-score.cjs) uses ten bars at 80 BPM, with synthesized bells, sustained chords and short clicks during assembly. The 720p performance measurements above come from a separate test. The film uses a fixed clock and offline encoding.

### Atelier solo film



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
