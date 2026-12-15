---
name: realtime-shader-simulation-to-video-capture
description: Build and audit offscreen deterministic video capture pipelines for real-time GLSL and WGSL fluid, particle, SDF, and post-process shader simulations. Use when decoupling shader u_time and PDE integration from wall-clock timers, auditing RGBA16F ping-pong FBO precision and linear-to-sRGB encoding, or piping aligned PBO/WebGPU readbacks into FFmpeg rawvideo. Not for static Vulkan/wgpu API sync reviews (gpu-shader-layout-and-sync-audit) or general mesh LOD checks (gaussian-splatting-and-mesh-lod-budget-check).
metadata:
  tier: open
  level: L4
  domain: graphics-rendering
  install: optional
  keywords: [glsl, wgsl, webgpu, webgl2, shader simulation, deterministic capture, u_time, rgba16f, pbo, bytesperrow, ffmpeg rawvideo]
  output-license: "the user's own shader source and rendered video frames; the skill adds no third-party content"
  verified-runtimes: [codex-cli]
---

# Realtime Shader Simulation to Video Capture

Real-time GLSL/WGSL simulations drop frames, clamp velocities, and shift gamma when recorded through wall-clock `MediaRecorder` loops, 8-bit ping-pong textures, unaligned readbacks, or double-applied transfer curves.

## Steps

1. Decouple `u_time` and PDE stepping from wall-clock timers:
   - Replace `performance.now() / 1000` and `requestAnimationFrame` + `MediaRecorder` live encoding with an explicit offline frame-step loop where `u_time = frameIndex / targetFps` and `dt = 1.0 / targetFps` (or fixed sub-steps per frame) are injected deterministically per frame.
   - Isolate ping-pong FBO / storage-texture state across resets and warm-up frames: clear both read/write attachments deterministically at `frameIndex == 0` so prior runs or stale VRAM never leak into frame 0.
2. Enforce simulation texture precision and single-pass color-space conversion:
   - Use `RGBA16F` (`rgba16float` in WebGPU, `EXT_color_buffer_float` in WebGL2) or `RGBA32F` for ping-pong velocity, pressure, divergence, and HDR accumulation buffers; flag `RGBA8` / `rgba8unorm` on advection/Navier-Stokes fields because `[0, 1]` clamping and 8-bit quantization destroy negative velocities and small gradients.
   - Apply linear-to-sRGB (`pow(..., 1/2.2)` or exact sRGB OETF) and premultiplied-alpha compositing strictly once at the display/output blit stage; never apply `pow(1/2.2)` in the shader when an sRGB canvas/swapchain, `MediaRecorder`, or downstream FFmpeg `colorspace` (`itrc=linear` -> `bt709`) transfer pass also encodes gamma (flag that combined path directly as the double-gamma bug, specifying `linear -> sRGB` strictly once).
3. Align GPU-to-CPU pixel readbacks and stream cleanly into FFmpeg `rawvideo`:
   - Enforce WebGPU `copyTextureToBuffer` `bytesPerRow` alignment to a multiple of `256` bytes (`Math.ceil(width * 4 / 256) * 256`, stripping row padding before piping if `bytesPerRow !== width * 4`) and WebGL2 asynchronous PBO (`PIXEL_PACK_BUFFER`) readback with `gl.fenceSync` or deterministic frame flush so readback never drops or tears frames.
   - Pipe exact-size raw frames (`-f rawvideo -pix_fmt rgba -s WxH -r 60`) directly to FFmpeg stdin with explicit color-space metadata (`-colorspace bt709 -color_trc iec61966-2-1 -pix_fmt yuv420p`) rather than variable-frame-rate `MediaRecorder` WebM streams.
4. Require deterministic frame-pacing and output verification before claiming 60fps capture parity:
   - Verify exact captured frame count (`frames == durationSec * targetFps`), constant frame timestamps (`ffprobe` `nb_frames` and constant `pkt_duration`), non-zero pixel variance, and zero dropped frames under GC or shader-compile pauses.

## Quarantine rules

- Mark unexecuted Chromium/Playwright offscreen captures, unverified `ffprobe` frame-count and constant-FPS pacing checks, unmeasured GPU readback/stall telemetry, and uninspected output video frames explicitly as `NOT OBSERVED / NOT VERIFIED`.
- Never claim lossless 60fps deterministic parity from static shader or Playwright script inspection alone.

## Output

Deliver strictly 4 numbered top-level sections starting literally with `1.`, `2.`, `3.`, and `4.` (do NOT use `#` or `##` Markdown headings like `## 1.`), in plain ASCII only, with NO 5th numbered section, NO trailing disposition heading, and NO concluding status line after section 4 (end section 4 immediately after the last quarantine item):

1. Determinism and Simulation Precision Audit: table evaluating `u_time` / `dt` clock coupling, `MediaRecorder` vs frame-stepped capture, ping-pong FBO reset isolation, and `RGBA16F` vs `RGBA8` field precision.
2. Color Space and Readback Alignment Findings: defects in linear-to-sRGB gamma passes, premultiplied alpha, WebGPU `bytesPerRow` (256-byte) / WebGL2 PBO stride handling, and FFmpeg `rawvideo` color-tag configuration.
3. Offscreen Deterministic Capture Fixes: concrete shader/host updates for deterministic `u_time = frame / fps`, `RGBA16F` ping-pong targets, aligned readback unpadding, and FFmpeg `rawvideo` piping.
4. Capture and Frame-Pacing Verification (`NOT OBSERVED / NOT VERIFIED`): explicit quarantine of unrun capture passes, `ffprobe` frame-count/pacing checks, and visual/stall audits.
