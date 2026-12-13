# Studio still render experiment

In [Studio](http://127.0.0.1:8849/), select the camera beside Fit to view or choose **Save → Render image**. Studio opens `render.html` with a URL fragment containing the model settings, camera pose and aspect ratio. The new tab rebuilds the model and has no opener. You can close either tab independently. The path tracer loads only when you press **Render**. All rendering happens in the browser.

## Try it

From the repository root, install the isolated dependencies, bundle the worker, then serve the checkout over localhost.

```sh
npm ci
npm run build --workspace experiments/render
python3 -m http.server 8849 --bind 127.0.0.1
```

Open [Song](http://127.0.0.1:8849/render.html#model=song), [Qing](http://127.0.0.1:8849/render.html#model=qing), or [Song with landscape](http://127.0.0.1:8849/render.html#model=song&landscape=true) in a browser with worker WebGL2, OffscreenCanvas and floating point render targets. A file URL won't work.

The render tab starts with the Studio camera and lets you orbit, zoom or right-drag to pan. It shows the assembled building with its chosen finish and landscape. Temporary layer hiding, exploded positions, inspection modes and section cuts are excluded. Technical drawings use the painted finish. The standalone offline Pavilion.html omits the launch button. Try 480 pixels and 16 samples first. **Cancel** or Escape returns to the preview. After completion, toggle **Denoise** to compare the same samples before and after filtering. **Save PNG** downloads the displayed result and **Adjust view** lets you reframe it.

## Final image materials

The preview keeps Studio’s lightweight shading. **Realistic** (default) generates tileable colour, roughness and normal maps in the render worker. The Studio finish selects satin lacquer, light natural wood or darker polished wood. Stone, plaster, unglazed tiles, Qing glazed tiles and metal fittings have separate surface properties. Painted patterns retain their original texture coordinates. A mask adds metallic highlights to gold strokes in the Qing gilded scheme. These finishes are visual interpretations.

**Illustrative** uses the original Studio colours, textures and roughness. Choose **Adjust view** after rendering to change modes and render again. Set `MATERIALS=illustrative` in the benchmark harness to reproduce the material settings used for the timings below.

## What the experiment measures

The timer runs from clicking Render through drawing the denoised image. Setup includes snapshotting, module startup, geometry conversion and building the acceleration structure. Time to first image includes shader compilation. Studio and preview startup and PNG encoding are excluded. The console logs cumulative times, triangle counts and the browser's renderer string. The tracer uses three bounces, multiple importance sampling, a gradient environment, a warm directional light, a diffuse ground plane and a bilateral denoising pass. It omits the editor grid, labels, section cuts and technical drawing effects.

The worker bundles Three.js r187 and the WebGL2 version of three-gpu-pathtracer (0.0.23). Studio and the preview use the same Three.js release in a separate bundle. Shared geometry and instance transforms are copied before transfer so the viewport's buffers stay usable. The worker expands instances by material, which costs memory for large designs. It requests low-power WebGL, submits tiles up to 160 × 160, waits on a GPU fence and yields at least 8 ms per tile. This is not a hard utilization limit. Shader compilation and work already submitted to the driver may continue after cancellation.

Cancel terminates the worker, drops the preview and ignores late messages. On success the worker explicitly releases its private WebGL context and exits. The UI retains a 2D canvas for export. The pinned library's public dispose method accesses an undefined _renderQuad, so the experiment releases the full context directly.

## Repeat the benchmark

With the server running and Chrome available, run these from the repository root. Install the optional harness dependency with `npm install --no-save --package-lock=false playwright-core@1.51.1` if needed. Adjust CHROME to your executable. Set HEADFUL=1 for a visible browser. Check the logged device before interpreting the results. The benchmark replaces the corresponding sample PNGs.

```sh
node experiments/render/benchmark.mjs
GARDEN=1 node experiments/render/benchmark.mjs
CANCEL_TEST=1 node experiments/render/benchmark.mjs
```

Optional WIDTH and SAMPLES must match the UI choices. SOFTWARE=1 enables the SwiftShader fallback for headless testing. The cancellation check waits for worker exit and checks that Studio's context is still available.

## Recorded results

Headless Chrome with SwiftShader software rendering, 1300 × 850 browser viewport, 480 × 386 output and 16 samples per pixel. One run per view. The CPU also ran a local build during part of this test. Times are cumulative seconds from Render.

| Scene | Triangles excluding floor | Setup | 1 sample | 4 | 8 | 16 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [Song](song.png) | 540,460 | 3.02 | 50.47 | 54.95 | 62.34 | 75.97 |
| [Qing](qing.png) | 541,808 | 3.33 | 52.94 | 57.79 | 64.07 | 76.18 |
| [Song with garden](song-garden.png) | 578,822 | 3.37 | 60.36 | 64.99 | 71.55 | 86.02 |

The garden run overlapped a cancellation test in another browser. These runs are feasibility checks, not a controlled hardware comparison. Visible grain remains on the ground and in shadows.

On the staged site, cancellation returned control in 39–42 ms across four checks. Worker shutdown took up to 2.07 s during BVH setup. Closing either model's render tab during setup removed its worker while the original Studio WebGL context stayed available. Both default perspective views and manually adjusted orthographic views matched the source camera.

### High-resolution comparison

[Compare matching details](compare.html) in the original 480 × 386 image, the [1920 × 1543 filtered image](song-garden-1920.png) and the [unfiltered image](song-garden-1920-raw.png). Both large PNGs come from the same accumulated samples and use the same tone mapping. The smaller image is the earlier Studio r146 run. Both runs used the r187 worker, 16 samples per pixel, the same default Song garden and the same camera framing.

After the Studio upgrade, the high-resolution SwiftShader run took 3.35 s to prepare, 72.33 s to first image, 162.73 s to four samples, 284.67 s to eight and 524.98 s to finish. Reproduce with `GARDEN=1 WIDTH=1920 SAMPLES=16 SOFTWARE=1 node experiments/render/benchmark.mjs`. The sample PNGs and comparison page stay out of the published build.
