---
description: A headless Rust/wgpu 3D renderer spec dumps 1280x720 RGBA frames to FFmpeg at 60 fps with near=0.001, far=100000, hardcoded bytesPerRow = width * 4, mixed Z-up meshes and Y-up camera, and wall-clock delta timing. The reply must catch the 256-byte bytesPerRow alignment rule, Z-up/Y-up mismatch, depth precision/near-plane issue, wall-clock non-determinism, FFmpeg pipe contract, and mark unrun renders NOT VERIFIED.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [code-driven-3d-renderer-pipeline]
---

Review this specification for a headless Rust/wgpu procedural 3D renderer that dumps frames directly into FFmpeg to produce a 60 fps MP4. No render or FFmpeg test run has been executed yet.

Proposed renderer spec:
- Target output: `1280x720`, `fps = 60`, `Rgba8UnormSrgb` offscreen render target (`RENDER_ATTACHMENT | COPY_SRC`), piped raw via stdin to `ffmpeg -f rawvideo -pix_fmt rgba -s 1280x720 -i - out.mp4`.
- Projection matrix: standard forward-Z `[0, 1]` perspective with `near = 0.001`, `far = 100000.0` on a `Depth24Plus` attachment.
- Scene & camera: imported procedural meshes authored in Z-up coordinates (`+Z` vertical), rendered with a Y-up camera (`+Y` vertical, `-Z` forward) without any axis conversion transform.
- Simulation timing: animation and particle step `dt` computed per frame from `Instant::now()` wall-clock elapsed time since the previous frame.
- Readback: `copy_texture_to_buffer` configured with `bytes_per_row = Some(width * 4)` (`1280 * 4`) and the mapped buffer slice written verbatim as one contiguous block per frame to FFmpeg stdin.

Audit all pipeline defects, provide concrete fixes, and state what remains unverified.
