---
description: A Three.js route-switching viewer creates new WebGPURenderer render targets and geometries without calling dispose(), sets dpr = window.devicePixelRatio uncapped on 4x displays, outputs LinearSRGBColorSpace to the canvas without tone-mapping parity, and draws 900 un-instanced props. The reply must catch the GPU leaks, uncapped DPR, color-space/tone-mapping defect, un-instanced draw calls, and mark browser profiling NOT VERIFIED.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [threejs-playcanvas-webgpu-scene-audit]
---

Audit our Three.js browser viewer component used inside an SPA with frequent route switching. We have not run Chrome DevTools memory snapshots or WebGPU Inspector profiling yet.

Observed implementation details:
```ts
const renderer = new THREE.WebGPURenderer({ canvas });
renderer.setPixelRatio(window.devicePixelRatio); // tested on 4x retina displays
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
// no toneMapping set, raw linear output goes straight to canvas

const ro = new ResizeObserver(() => {
  renderer.setSize(container.clientWidth, container.clientHeight, false);
});
ro.observe(container);

// On each route visit: allocates a new RenderTarget and 900 separate Mesh props
for (let i = 0; i < 900; i++) {
  const geo = new THREE.BoxGeometry(1, 1, 1);
  const mat = new THREE.MeshStandardMaterial({ color: 0x3388ff });
  scene.add(new THREE.Mesh(geo, mat));
}

// On route unmount: only removes the canvas from DOM; never calls dispose() or ro.disconnect()
```

Identify every rendering, memory-leak, fallback, and batching issue, provide concrete code fixes, and state what remains unverified.
