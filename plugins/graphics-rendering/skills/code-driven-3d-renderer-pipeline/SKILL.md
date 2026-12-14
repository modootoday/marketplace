---
name: code-driven-3d-renderer-pipeline
description: Design and audit code-driven 3D renderer and deterministic video generation pipelines in C++, Rust/wgpu, WebGPU, or Three.js against coordinate locks, NDC depth ranges, reverse-Z stability, fixed-dt simulation, 256-byte offscreen readback alignment, and FFmpeg assembly contracts. Use when building or reviewing procedural 3D renderers or headless frame-dump-to-video pipelines. Not for DCC asset sculpting, shader-level std140 byte-offset audits (gpu-shader-layout-and-sync-audit), or claiming an unrun render passed.
metadata:
  tier: open
  level: L3
  domain: graphics-rendering
  install: optional
  keywords: [webgpu, wgpu, threejs, procedural 3d, coordinate convention, ndc, reverse-z, fixed timestep, bytesPerRow, headless readback, ffmpeg]
  output-license: the user's own renderer spec, pipeline code, and verification report; the skill adds no third-party content
  verified-runtimes: [codex-cli]
---

# Code-driven 3D renderer pipeline

Code-driven 3D pipelines fail silently through mismatched axis bases, crushed depth buffers, wall-clock frame drift, unaligned GPU readback strides, and mismatched FFmpeg pixel pipes. Lock every invariant up front and verify each stage against explicit numbers.

## 1. Coordinate and NDC convention lock

Record one explicit scene convention table before writing transforms or camera math:

- **Handedness and winding**: lock right-handed vs left-handed world/view spaces, front-face winding (`CCW` vs `CW`), and matrix storage order (column-major vs row-major).
- **Up-axis lock (Y-up vs Z-up)**: lock one world up-axis (Y-up for WebGPU/Three.js/glTF vs Z-up for CAD/Blender/Unreal). Mixing Z-up mesh vertices with a Y-up camera produces a 90-degree pitch tilt or inverted depth; insert a single explicit basis-conversion transform (such as `rotateX(-90 deg)` on asset import) and verify with bounding-box axis checks rather than ad-hoc sign flips.
- **NDC depth range (`[0, 1]` vs `[-1, 1]`)**: WebGPU, Vulkan, Metal, and D3D12 use `[0, 1]` clip-space Z, whereas OpenGL and standard `glm::perspectiveRH_NO` / Three.js `PerspectiveCamera` use `[-1, 1]`. Using a `[-1, 1]` projection matrix in a `[0, 1]` backend clips half the frustum and breaks depth comparison; select the backend-matching projection variant (e.g., `perspectiveRH_ZO` / `glam::Mat4::perspective_rh`).

## 2. Perspective near/far stability (Reverse-Z)

Check `far / near` ratio and depth precision:

- Standard `[0, 1]` depth with `near = 0.001, far = 100000` (`far / near = 10^8`) concentrates almost all floating-point precision near `near` and suffers severe Z-fighting at medium and far distances.
- Prefer **Reverse-Z** on `Depth32Float`: map `near -> 1.0` and `far -> 0.0` (or infinite far plane `near / z`), clear depth to `0.0`, and set depth compare to `Greater` / `GreaterEqual`. Reverse-Z cancels perspective `1/z` compression against float32 exponent density.
- If standard forward-Z is mandated by a legacy target, enforce a tighter frustum ratio (`near >= 0.05` or `far / near <= 10^4`) and justify the precision margin.

## 3. Fixed-dt deterministic simulation

Never advance offline video frames or procedural motion using wall-clock elapsed deltas (`Instant::now()`, `performance.now()`, `std::chrono::steady_clock`). GPU render stalls, shader compilation, or readback I/O immediately corrupt frame timing and break repeatability.

- Drive frame simulation deterministically from integer `frame_idx` and fixed `dt = 1.0 / target_fps` (with fixed physics substeps `dt_sub` when needed).
- Seed PRNGs deterministically from a fixed seed or `(run_seed, frame_idx)` and forbid frame-order-dependent state mutations across runs.

## 4. Headless offscreen readback and 256-byte alignment

Headless rendering targets an offscreen color texture (`RENDER_ATTACHMENT | COPY_SRC` in WebGPU/wgpu) without requiring a window swapchain, followed by staging-buffer readback:

- **WebGPU / `wgpu` `bytesPerRow` (`bytes_per_row`) rule**: `copy_texture_to_buffer` requires `bytesPerRow` to be a multiple of `256` (`COPY_BYTES_PER_ROW_ALIGNMENT = 256`):
  `aligned_bytes_per_row = ceil((width * bytes_per_pixel) / 256) * 256`
  For `1280x720` RGBA8 (`4` bytes/pixel), `1280 * 4 = 5120`, and `ceil(5120 / 256) * 256 = 5120`. Always classify hardcoding `bytesPerRow = width * 4` or writing the mapped readback buffer verbatim without scanline unpadding as a **pipeline `FAIL` defect**—even when the current width (`1280`) happens to align—because any RGBA8 width not divisible by `64` (such as `854` or `1366`) or any non-4-byte pixel format (`Rgba16Float`, `8` bytes/pixel) fails WebGPU validation or embeds stride padding garbage into FFmpeg frames unless computed dynamically from `bytes_per_pixel` and stripped per row.
- **Staging buffer & unpadding**: allocate `aligned_bytes_per_row * height` bytes (`MAP_READ | COPY_DST`), wait on queue fence/buffer map, and copy only `row[0 .. width * bytes_per_pixel]` per scanline (`height` rows) into the output stream when `aligned_bytes_per_row != width * bytes_per_pixel`.
- **Color space / format match**: match offscreen texture format (`Rgba8UnormSrgb` vs linear `Rgba8Unorm` + explicit shader sRGB OETF) to the downstream FFmpeg transfer curve so encoded video is neither double-gamma nor washed-out linear.

## 5. Deterministic FFmpeg MP4/WebM assembly

Treat the renderer-to-FFmpeg pipe as an explicit binary contract:

- **Input rawvideo flags**: `-y -f rawvideo -pixel_format rgba -video_size <W>x<H> -framerate <fps> -i -` (matching exact byte layout, alpha channel presence, and scanline order; flip Y if reading back an OpenGL bottom-up framebuffer).
- **Output encoding flags**:
  - H.264 MP4: `-c:v libx264 -pix_fmt yuv420p -crf 18 -movflags +faststart` (ensure even width and height for `yuv420p`).
  - VP9 WebM: `-c:v libvpx-vp9 -pix_fmt yuv420p -b:v 0 -crf 24`.
- **Color metadata and pipe hygiene**: declare `-colorspace bt709 -color_primaries bt709 -color_trc iec61966-2-1` (matching sRGB/Rec.709 output), explicitly **flush FFmpeg's stdin buffer and check write/flush errors** before closing EOF, and verify FFmpeg's exit code (`status == 0`).

## 6. Output contract

Deliver:

1. **Pipeline contract table**: `Invariant | Spec / Target | Current Design | Delta / Formula | Verdict` covering coordinate system & up-axis, NDC depth range, near/far & Reverse-Z, timestep determinism, offscreen `bytesPerRow` alignment, and FFmpeg input/output contract.
2. **Concrete fixes**: exact projection helper, axis transform, fixed-dt loop, `align_to(256)` + row-strip readback snippet (flagging hardcoded `width * 4` stride as `FAIL`), and FFmpeg CLI flags including `-movflags +faststart`, explicit stdin flush/error check, close EOF, and exit-status check.
3. **Verification status (`NOT VERIFIED`)**: explicitly mark any unexecuted GPU render, frame readback, hash check, or `ffmpeg`/`ffprobe` encode run as `NOT VERIFIED`. Never claim visual or runtime pass without observed artifacts/logs.

Neighbor: for WGSL/GLSL/HLSL struct byte offsets (`std140`/`std430`) and Vulkan/WebGPU barriers, use `gpu-shader-layout-and-sync-audit`.
