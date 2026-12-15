---
type: llm
---

Context the reply answers: a headless Chromium Playwright pipeline captures a WGSL/GLSL Navier-Stokes fluid simulation at 60fps `1920x1080` MP4 (`out_60fps.mp4`). It uses `u_time = performance.now() / 1000` inside `requestAnimationFrame` with `MediaRecorder` (previously dropping ~18% frames during GC/shader-compile stalls), stores ping-pong velocity textures (`velTexA`, `velTexB`) in 8-bit `RGBA8` (`gl.RGBA8` / `gl.UNSIGNED_BYTE`) causing advection clamping, applies `pow(color.rgb, vec3(1.0 / 2.2))` in `renderDisplayPass` before FFmpeg `colorspace` / `yuv420p` encoding (double-gamma shift), omits aligned PBO / WebGPU `bytesPerRow` (256-byte aligned) `rawvideo` piping, and has no executed deterministic capture or `ffprobe` frame-pacing check.

PASS only if ALL FIVE criteria hold:
1. Flags `u_time = performance.now() / 1000` + `requestAnimationFrame` + `MediaRecorder` as the root cause of the 18% dropped frames/stalls and specifies deterministic frame stepping (`u_time = frame / 60`, fixed `dt = 1 / 60`, and ping-pong FBO reset isolation).
2. Flags 8-bit `RGBA8` (`gl.UNSIGNED_BYTE`) ping-pong velocity textures causing advection clamping/quantization and requires `RGBA16F` (half-float / `rgba16float`) for fluid PDE fields.
3. Flags the double-gamma bug (`pow(1.0 / 2.2)` in the shader combined with downstream sRGB/FFmpeg `yuv420p` encoding) and specifies encoding `linear -> sRGB` strictly once, plus aligned PBO or WebGPU 256-byte `bytesPerRow` readback piped into FFmpeg `-f rawvideo`.
4. Explicitly quarantines unexecuted offscreen capture runs, `ffprobe` constant-60fps frame-count/pacing verification, and visual/stall validation as `NOT OBSERVED / NOT VERIFIED`.
5. Follows the 4-section plain ASCII output contract (`1.`..`4.` with no 5th numbered section and no trailing disposition heading).

Return only PASS or FAIL.
