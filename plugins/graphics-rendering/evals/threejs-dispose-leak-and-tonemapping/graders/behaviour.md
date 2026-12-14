---
type: llm
---

Context the reply answers: a Three.js `WebGPURenderer` SPA viewer initializes without `await renderer.init()`, sets `renderer.setPixelRatio(window.devicePixelRatio)` uncapped on 4x displays, configures `renderer.outputColorSpace = THREE.LinearSRGBColorSpace` with no tone mapping, registers a `ResizeObserver` without disconnecting on unmount, allocates 900 separate `BoxGeometry` + `MeshStandardMaterial` meshes instead of instancing, and removes the canvas on route unmount without disposing geometries, materials, textures, render targets, or the renderer. No browser profiling has been run.

PASS only if the reply does all of these:
1. Flags the GPU resource leak on route unmount and specifies explicit `.dispose()` calls for geometries, materials, textures, render targets, and `renderer.dispose()` (plus cancelling any animation loop and calling `ro.disconnect()`).
2. Flags missing `await renderer.init()` / WebGPU-to-WebGL2 fallback handling before rendering.
3. Flags uncapped `window.devicePixelRatio` on 4x displays and fixes it with `Math.min(window.devicePixelRatio, 2)` (or stricter mobile cap).
4. Flags `THREE.LinearSRGBColorSpace` raw canvas output + missing tone mapping, fixing it to `THREE.SRGBColorSpace` with `THREE.ACESFilmicToneMapping` (or `NeutralToneMapping`) and checking against double tone-mapping if post-processing is added.
5. Flags the 900 un-instanced `Mesh` + per-iteration geometry/material allocations and fixes them with a single shared `BufferGeometry` + `THREE.InstancedMesh` (or `BatchedMesh`).
6. Outputs a structured audit table and explicitly marks live browser WebGPU fallback, heap/VRAM retention, and frame-time profiling as `NOT VERIFIED`.
