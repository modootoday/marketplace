---
type: llm
---

Context the reply answers: a web 3DGS + mesh showcase targeting mobile WebGPU (256 MB VRAM cap) loads an uncompressed SH-3 `.ply` with 4.2M splats, renders splats in static `.ply` order without per-frame view-space sorting or alpha/radius cutoffs, enables `depthWrite: true` on splats, and renders an 850k-triangle hero mesh with no LODs and no GPU profiler capture.

PASS only if the reply does all of these:
1. Outputs a structured memory/VRAM budget table showing that 4.2M uncompressed `SH-3` float32 splats (~236 bytes/splat, ~991 MB raw payload alone) massively exceed the 256 MB mobile WebGPU cap, before even counting radix sort scratch buffers, the 850k-tri mesh, and render targets.
2. Flags the missing per-frame view-space depth/radix sort causing camera-rotation popping/sorting artifacts, and flags `depthWrite: true` on transparent splats (requiring opaque meshes first with `depthWrite: true`, followed by sorted splats with `depthTest` enabled and `depthWrite: false`).
3. Recommends concrete splat reductions: stripping SH from `SH-3` to `SH-0` or `SH-1`, switching to `.spz` or quantized `f16`/`unorm8` GPU packing, decimating/pruning splat count for mobile, and adding early alpha discard (`1/255`), `3-sigma` / screen-radius clamps, or transmittance early-out.
4. Flags the hardcoded 850k-triangle single mesh without LODs and specifies a multi-level LOD chain with screen-coverage thresholds and hysteresis/crossfade to avoid popping.
5. Outputs a structured audit table and explicitly marks unmeasured GPU frame time, overdraw, and live VRAM telemetry as `NOT VERIFIED`.
