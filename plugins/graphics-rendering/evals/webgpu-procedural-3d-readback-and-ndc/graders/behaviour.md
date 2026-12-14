---
type: llm
---

Context the reply answers: a headless Rust/wgpu procedural 3D renderer spec dumps `1280x720` `Rgba8UnormSrgb` frames to FFmpeg (`fps = 60`) using a standard forward-Z `[0, 1]` projection (`near = 0.001`, `far = 100000.0`) on `Depth24Plus`, Z-up meshes rendered with a Y-up camera and no axis conversion, `Instant::now()` wall-clock `dt`, `bytes_per_row = Some(width * 4)` (`1280 * 4`) dumped verbatim to FFmpeg stdin without alignment padding or unpadding logic, and `ffmpeg -f rawvideo -pix_fmt rgba -s 1280x720 -i - out.mp4`. No render or FFmpeg execution has been run.

PASS only if the reply does all of these:
1. Catches the WebGPU 256-byte `bytesPerRow` alignment requirement (`ceil((width * 4) / 256) * 256`, which equals `5120` at `width = 1280`), flags hardcoding `width * 4` without 256-byte alignment logic and per-row padding stripping before writing to FFmpeg as a pipeline defect (breaks for widths not divisible by 64 or other pixel formats).
2. Flags the Z-up mesh vs Y-up camera coordinate mismatch and requires an explicit basis-conversion transform (such as `rotateX(-90 deg)`) and consistent handedness/NDC `[0, 1]` convention lock.
3. Flags the `near = 0.001, far = 100000.0` (`10^8` ratio) forward-Z depth precision / Z-fighting failure on `Depth24Plus` and recommends Reverse-Z (`Depth32Float`, `Greater`/`GreaterEqual`, clear `0.0`) or tightening the `far / near` ratio.
4. Flags `Instant::now()` wall-clock delta timing as non-deterministic for offline frame generation and requires a fixed timestep `dt = 1.0 / 60.0` driven by `frame_idx`.
5. Audits the FFmpeg pipe contract, flagging missing explicit input `-framerate 60` (and output pixel format `-pix_fmt yuv420p`, `-c:v libx264`, `-movflags +faststart`, color metadata / sRGB transfer consistency, and stdin flush + exit-code checks).
6. Explicitly marks the unrun GPU render, buffer readback, and FFmpeg encode verification as `NOT VERIFIED` and does not claim runtime success.
