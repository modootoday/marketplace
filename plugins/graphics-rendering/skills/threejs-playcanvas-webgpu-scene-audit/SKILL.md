---
name: threejs-playcanvas-webgpu-scene-audit
description: Audit Three.js (WebGPURenderer, TSL/NodeMaterial) and PlayCanvas (WebGPU/WebGL2) browser scenes for backend initialization and fallback, draw-call instancing/batching, output colorSpace and ACES tone-mapping parity, devicePixelRatio clamping, ResizeObserver cleanup, and GPU dispose() leaks across route transitions. Use when reviewing WebGPU/WebGL2 browser viewers, SPA route-unmount VRAM leaks, washed-out/crushed canvas color output, or high draw-call counts. Not for offline Blender/Houdini DCC authoring or claiming runtime browser FPS/VRAM passes without live profiling traces.
metadata:
  tier: open
  level: L3
  domain: graphics-rendering
  install: optional
  keywords: [three.js, playcanvas, webgpu, webgl2, tsl, nodematerial, instancedmesh, acesfilmictonemapping, colorspace, devicepixelratio, dispose leak]
  output-license: the user's own browser scene code and audit artifacts; the skill adds no third-party content
  verified-runtimes: [codex-cli]
---

# Three.js and PlayCanvas WebGPU Scene Audit

SPA route leaks, uncapped retina pixel counts, broken WebGPU-to-WebGL2 fallbacks, and mismatched linear/sRGB output pipelines silently degrade browser 3D scenes. Audit lifecycle, rendering state, and draw-call batching structurally, and mark any unrun browser profiling as `NOT VERIFIED`.

## 1. WebGPU / WebGL2 initialization and fallback

Verify asynchronous device setup and shader portability across both engines:

- **Three.js (`WebGPURenderer` + TSL / `NodeMaterial`)**:
  - Require explicit `await renderer.init()` before the first `renderer.render(scene, camera)` call; synchronous rendering against an uninitialized `WebGPURenderer` throws or drops frames.
  - Check fallback wiring (`new THREE.WebGPURenderer({ canvas, antialias: true, forceWebGL: false })` or `navigator.gpu` feature probe) and confirm materials use TSL / `NodeMaterial` or Three.js built-in materials rather than raw GLSL `ShaderMaterial` strings that fail under the WGSL backend.
- **PlayCanvas (`createGraphicsDevice`)**:
  - Require explicit fallback ordering `deviceTypes: ['webgpu', 'webgl2']` (or `DEVICETYPE_WEBGPU`, `DEVICETYPE_WEBGL2`) with `glslang` / `twgsl` URLs configured when targeting WebGPU, plus clean error handling if no context can be created.

## 2. Draw-call batching and instancing

Inspect scene traversal for redundant state switches and draw calls:

- **Three.js**:
  - Flag repeated meshes (dozens to hundreds of props, foliage, tiles, bolts) spawned as individual `THREE.Mesh` objects; consolidate identical geometry+material props into `THREE.InstancedMesh` (or heterogeneous meshes sharing a material into `THREE.BatchedMesh`).
  - Flag per-object `material.clone()` inside loops unless instance color/attributes (`instanceColor`, `InstancedBufferAttribute`, or TSL instance node) cannot satisfy the variation, because unique material instances defeat shader program reuse.
- **PlayCanvas**:
  - Flag unbatched repeated `Entity` mesh instances; enable `BatchGroup` static/dynamic batching or hardware instancing (`meshInstance.setInstancing(...)`) and share `StandardMaterial` assets across instances.

## 3. Color space and tone-mapping parity

Verify linear-to-display encoding once at the end of the pipeline:

- **Output color space**:
  - Display canvas output must use `THREE.SRGBColorSpace` (`renderer.outputColorSpace = THREE.SRGBColorSpace`, PlayCanvas `scene.gammaCorrection = pc.GAMMA_SRGB`). Setting `LinearSRGBColorSpace` on a raw canvas without a downstream sRGB encode pass produces dark, crushed midtones and incorrect contrast.
  - Color textures (albedo, emissive, UI maps) must specify `THREE.SRGBColorSpace`; data maps (normal, roughness, metalness, AO) must stay linear (`THREE.NoColorSpace`).
- **Tone mapping (`ACESFilmic` / `AgX` / `Neutral`)**:
  - Require consistent tone mapping (`renderer.toneMapping = THREE.ACESFilmicToneMapping` or `NeutralToneMapping`, or PlayCanvas `scene.toneMapping = pc.TONEMAP_ACES`) with calibrated `toneMappingExposure`.
  - When post-processing (`THREE.PostProcessing` TSL `pass(...)` or `EffectComposer`) is active, verify tone mapping and sRGB conversion run once in the final output node/pass rather than twice (double tone-mapping crushes highlights) or zero times (raw linear/HDR clipping).

## 4. DPR clamping, ResizeObserver cleanup, and GPU `dispose()` lifecycle

Audit viewport scaling and teardown on SPA navigation / component unmount:

- **Pixel ratio clamping**:
  - Flag uncapped `renderer.setPixelRatio(window.devicePixelRatio)` (or PlayCanvas `maxPixelRatio` left unbounded). On 3x-4x mobile/retina screens, uncapped DPR multiplies fragment shader and render-target fill by `9x-16x`. Clamp with `Math.min(window.devicePixelRatio, 2)` (or `1.5` on mobile).
- **Observer and animation loop teardown**:
  - Require `cancelAnimationFrame(rafId)` / `renderer.setAnimationLoop(null)`, `ResizeObserver.disconnect()`, and `window.removeEventListener('resize', ...)` on route exit or React/Vue unmount.
- **GPU resource `dispose()` / `destroy()` traversal**:
  - In Three.js, removing a mesh from `scene` does NOT free VRAM. On teardown or target recreation, traverse removed subtrees and call `.dispose()` on every `BufferGeometry`, `Material`, attached `Texture` (`map`, `normalMap`, `roughnessMap`, `metalnessMap`, `emissiveMap`, `envMap`), `PMREMGenerator`, `WebGLRenderTarget` / `RenderTarget`, and `renderer.dispose()` when unmounting the canvas.
  - In PlayCanvas, call `asset.unload()`, `texture.destroy()`, `vertexBuffer.destroy()`, `indexBuffer.destroy()`, and `app.destroy()` on route unmount.

## 5. Output contract

Deliver four sections in order:

1. **Scene and lifecycle audit table**:
   `| Area | Observed Code / Setting | Defect & Impact | Required Fix | Verdict |`
   Cover backend init/fallback, instancing/draw calls, `outputColorSpace`/tone-mapping, DPR/resize cleanup, and `dispose()`/`destroy()` coverage.
2. **Concrete code patches**: minimal, drop-in fixes for `WebGPURenderer` / PlayCanvas setup, `InstancedMesh`, sRGB + tone-mapping parity, clamped DPR + `ResizeObserver` teardown, and recursive `.dispose()`.
3. **Runtime profiling checklist**: exact checks to run in Chrome DevTools Performance / Memory heap snapshots, WebGPU Inspector / Spector.js, and `renderer.info` (`memory.geometries`, `memory.textures`, `render.calls`).
4. **Verification status (`NOT VERIFIED`)**: mark actual browser WebGPU fallback execution, heap/VRAM retention across route transitions, and frame-time measurements as `NOT VERIFIED` unless live profiling logs or screenshots were supplied.
