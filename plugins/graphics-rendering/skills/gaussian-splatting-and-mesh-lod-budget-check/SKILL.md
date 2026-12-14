---
name: gaussian-splatting-and-mesh-lod-budget-check
description: Audit 3D Gaussian Splatting (.ply, .splat, .spz) and hybrid mesh-plus-splat rendering pipelines for depth or radix sorting order, spherical harmonics (SH) degree memory cost, overdraw and alpha-blending cutoffs, mesh LOD screen-size transitions, and desktop vs WebGPU mobile VRAM and draw-call budgets. Use when reviewing 3DGS asset payloads, splat sorting shaders, hybrid mesh-splat compositing, or mobile WebGPU memory caps. Not for authoring 3DGS training loops, photogrammetry capture, or claiming frame-time or VRAM passes without measured GPU captures.
metadata:
  tier: open
  level: L3
  domain: graphics-rendering
  install: optional
  keywords: [3d gaussian splatting, 3dgs, ply, splat, spz, spherical harmonics, radix sort, mesh lod, webgpu, vram budget, overdraw]
  output-license: the user's own splat assets, scene configurations, and pipeline audit artifacts; the skill adds no third-party content
  verified-runtimes: [codex-cli]
---

# Gaussian Splatting and Mesh LOD Budget Check

Uncompressed spherical harmonics, unsorted alpha splats, and un-decimated hybrid meshes exhaust mobile WebGPU VRAM and tank frame rates silently. Audit splat payload math, GPU sort buffers, alpha cutoffs, and mesh LOD transitions numerically, and mark any unmeasured frame or VRAM capture as `NOT VERIFIED`.

## 1. Splat format and spherical harmonics (SH) memory math

Compute exact per-splat and total GPU buffer footprints before accepting a `.ply`, `.splat`, or `.spz` payload:

- **Per-splat payload breakdown**:
  - Geometry core: `position` (3 floats), `scale` (3 floats), `rotation` quaternion (4 floats), `opacity` (1 float), and SH DC term `f_dc` (3 floats) = `14` floats (`56` bytes in raw float32 `.ply`).
  - Higher-order SH coefficients (`f_rest`):
    - `SH-0` (view-independent diffuse only): `0` extra coefficients -> `14` floats = `56` bytes/splat (`~235 MB` per 4.2M splats in uncompressed float32 `.ply`, before GPU unpack buffers).
    - `SH-1`: `3 * 3 = 9` extra floats (`23` total) -> `92` bytes/splat.
    - `SH-2`: `8 * 3 = 24` extra floats (`38` total) -> `152` bytes/splat.
    - `SH-3` (48 total SH coefficients = 3 DC + 45 `f_rest`): `59` floats = `236` bytes/splat in uncompressed float32 `.ply` (`4.2M * 236 B = ~991 MB` raw CPU/GPU payload alone, nearly 4x a `256 MB` mobile WebGPU cap).
- **Quantization and compact formats**:
  - `.splat` packs quantized position, scale, RGBA color, and uint8 quaternion into `32` bytes/splat (`SH-0` only).
  - `.spz` applies gzip-compressed quantized SH + fixed-point positions/rotations/scales (~10x smaller on disk than `.ply`); verify the runtime unpack layout because WebGPU buffers still expand quantized `.spz` into GPU-readable `f16` / `u32` packed texels or storage buffers.
  - On mobile WebGPU (`256 MB` VRAM budget), flag `SH-3` or uncompressed float32 `.ply` above ~`500K-1M` splats as `FAIL`; explicitly recommend **asset-level splat count decimation/pruning** (trimming redundant/low-opacity Gaussians down to a mobile-sized asset payload <= `500K-1.2M` splats, rather than relying only on runtime culling or streaming), stripping SH to `SH-0` or `SH-1`, and quantizing attributes to `.spz` / `f16` / `unorm8` (<= `32-48` bytes/splat on GPU) to fit VRAM alongside sort buffers and render targets.

## 2. Sorting order, overdraw, and alpha-blending cutoffs

Inspect the GPU sort and splat rasterizer/compositor pipeline:

- **View-space depth / radix sort**:
  - Gaussian splats are order-dependent transparent primitives; skipping sort or sorting only once at load causes popping and color inversion during camera rotation.
  - Verify a GPU radix sort (or bitonic/CPU fallback throttled only within strict angular threshold) computes 16-bit/32-bit view-space Z keys every frame camera view changes, plus key/index ping-pong and histogram buffers (`~16-24` bytes/splat of extra GPU memory).
  - Check front-to-back vs back-to-front blending equations: back-to-front uses standard `ONE, ONE_MINUS_SRC_ALPHA` (premultiplied) or `SRC_ALPHA, ONE_MINUS_SRC_ALPHA`; front-to-back requires under-operator `ONE_MINUS_DST_ALPHA, ONE` with accumulated transmittance `T`. Mixing the two corrupts occlusion.
- **Overdraw and cutoff bounds**:
  - Enforce early fragment/quad alpha discard (e.g., `alpha < 1.0 / 255.0` or `3-sigma` Mahalanobis distance `dot(d, d) > 9.0` culling in vertex/compute) so degenerate large splats do not cover the viewport.
  - Clamp maximum screen-space splat radius or tile footprint and terminate front-to-back compositing when transmittance saturates (`T < 0.004`).
- **Hybrid mesh + splat depth integration**:
  - Render opaque meshes first with depth write ON (`depthWrite: true`), then render sorted splats with depth test ON (`depthCompare: 'less'`) and depth write OFF (`depthWrite: false`) against the shared depth buffer. Writing depth from transparent splats occludes splats behind them.

## 3. Mesh LOD transitions and platform budgets

Audit any foreground/background polygonal meshes sharing the frame with splats:

- **Mesh LOD chain**:
  - Flag single high-poly meshes lacking LOD0/LOD1/LOD2/LOD3 levels. Require screen-space height/coverage thresholds (e.g., `> 40%` LOD0, `15-40%` LOD1, `5-15%` LOD2, `< 5%` LOD3 or culled) with hysteresis deadbands (`~2-5%`) or crossfade/dithered LOD transitions to prevent visual popping.
- **Target budget baselines** (adjust only if the user states stricter platform specs):
  - **Mobile WebGPU**: total VRAM <= `256 MB` (including splat storage buffers, radix sort scratch buffers, mesh vertex/index buffers, textures, and color/depth/MSAA render targets), active splats typically <= `500K-1.2M` quantized, mesh draw calls <= `100-150`, triangles <= `150K-300K`.
  - **Desktop WebGPU / native**: higher splat counts (`2M-5M+`) and `SH-2/SH-3` remain bounded by GPU VRAM (`<= 1-2 GB` web tab ceiling) and draw-call budget (`<= 500-1000`).

## 4. Output contract

Deliver four sections in order:

1. **Memory and format budget table**:
   `| Component | Format / Degree | Count / Resolution | Bytes per Unit | Estimated VRAM | Target Cap | Verdict |`
   Show explicit arithmetic for raw `.ply`/`.splat`/`.spz` unpacked GPU buffers, SH coefficient overhead, radix sort scratch buffers, mesh buffers, and render targets.
2. **Sorting, overdraw, and mesh LOD audit table**:
   `| Stage / Asset | Observed Behavior | Failure Mode | Required Fix | Verdict |`
3. **Concrete optimization plan**: exact steps (SH degree reduction, `.spz`/`f16`/`unorm8` quantized GPU packing, asset-level splat decimation/pruning for mobile payload targets, radix sort key/index pass + alpha/radius cutoffs, opaque-first depth-write-off compositing, mesh LOD chain + hysteresis).
4. **Verification status (`NOT VERIFIED`)**: mark GPU frame time, overdraw heatmaps, and live VRAM allocation as `NOT VERIFIED` whenever RenderDoc, Chrome WebGPU profiler, `timestamp-query`, or device memory captures were not provided.
