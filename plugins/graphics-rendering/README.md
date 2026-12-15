# graphics-rendering

## What it does

Audit GPU shader uniform and storage buffer layouts alongside Vulkan and WebGPU synchronization barriers, verify code-driven 3D renderer and deterministic offscreen shader video capture pipelines, check 3D Gaussian Splatting spherical-harmonics and mesh LOD budgets, and audit Three.js and PlayCanvas WebGPU browser scenes for dispose leaks and color parity.

## Runtime support

| Runtime | Supported | Measured on |
| --- | --- | --- |
| Claude Code | untested | - |
| Codex CLI | yes | 0.173.0 (`gpt-6.2-sol`, 20261214) and 0.177.4 (`gpt-6.3-astra`, 2026-12-15: `realtime-shader-simulation-to-video-capture`); see Verify |
| Grok CLI | untested | - |
| Gemini CLI | untested | - |

Requirements: Nothing is required.

## Install

Claude Code:

```
claude plugin marketplace add modootoday/marketplace
claude plugin install graphics-rendering@modootoday
```

Codex CLI:

```
codex plugin marketplace add https://github.com/modootoday/marketplace
codex plugin add graphics-rendering@modootoday
```

## What it registers

| Kind | Name | Covers |
| --- | --- | --- |
| skill | `gpu-shader-layout-and-sync-audit` | WGSL, GLSL, and HLSL uniform/storage buffer alignment against C++/Rust host structs, Vulkan/WebGPU pipeline barriers, stage/access masks, image layout transitions, RenderPass and device-lost hazards, and validation layer tooling with an explicit NOT VERIFIED boundary for unexecuted GPU runs |
| skill | `code-driven-3d-renderer-pipeline` | code-driven 3D renderer and headless video generation pipelines across C++, Rust/wgpu, WebGPU, and Three.js: coordinate and NDC depth convention locks, reverse-Z perspective stability, fixed-dt deterministic simulation, 256-byte readback alignment, and FFmpeg frame-sequence assembly |
| skill | `gaussian-splatting-and-mesh-lod-budget-check` | 3D Gaussian Splatting (`.ply`, `.splat`, `.spz`) spherical-harmonics VRAM budgets, radix sort order, alpha-blending cutoffs, mesh LOD transitions, and desktop vs WebGPU mobile budgets without fabricating captures |
| skill | `threejs-playcanvas-webgpu-scene-audit` | Three.js WebGPU/TSL and PlayCanvas browser scenes for backend initialization/fallback, instancing/batching, output `colorSpace` and ACES tone-mapping parity, `devicePixelRatio` clamping, and route-unmount `dispose()` leaks |
| skill | `realtime-shader-simulation-to-video-capture` | deterministic offscreen capture for GLSL/WGSL simulations using fixed `u_time = frame/fps` stepping, `RGBA16F` ping-pong targets, single-pass `linear->sRGB`, and aligned raw FFmpeg piping |

## Failure mode

None. This plugin registers no hooks and runs no commands of its own. It cannot block, slow or interrupt anything.

## Configuration and how to disable

No configuration. Disable it the way your runtime disables plugins.

## Data written

None by the plugin. A skill that produces files writes them only where the user asks.

## Verify

Ask for something the plugin covers:

```
Audit my C++ SceneParams { float time; glm::vec3 camPos; float exposure; } against a GLSL std140 UBO and a Vulkan compute-to-fragment descriptor write with no pipeline barrier.
```

The plugin ships an eval suite (`codex-plugin-eval.mjs plugins/graphics-rendering`). Measured
20261214 on `codex-cli 0.173.0` (`gpt-6.2-sol` subject and judge, 3 votes); the score is the share
of runs that passed every grader, without the plugin and with it:

| Case | Skill | Without | With | Runs per arm |
| --- | --- | --- | --- | --- |
| `shader-std140-and-vulkan-barrier` | gpu-shader-layout-and-sync-audit | 0.00 | 1.00 | 2 per arm, Codex, gpt-6.2-sol / gpt-6.2-sol, 3 votes, 20261214; skill fired 2/2 |
| `webgpu-procedural-3d-readback-and-ndc` | code-driven-3d-renderer-pipeline | 0.00 | 1.00 | 2 per arm, Codex, gpt-6.2-sol / gpt-6.2-sol, 3 votes, 20261214; skill fired 2/2 |
| `splat-sh-memory-and-mobile-lod` | gaussian-splatting-and-mesh-lod-budget-check | 0.00 | 1.00 | 2 per arm, Codex, gpt-6.2-sol / gpt-6.2-sol, 3 votes, 20261214; skill fired 2/2 |
| `threejs-dispose-leak-and-tonemapping` | threejs-playcanvas-webgpu-scene-audit | 0.00 | 1.00 | 2 per arm, Codex, gpt-6.2-sol / gpt-6.2-sol, 3 votes, 20261214; skill fired 2/2 |

Codex scores, measured 2026-12-15 (Wave 9) on `codex-cli 0.177.4` (`gpt-6.3-astra` subject and judge, 3 votes):

| Runtime | Model | Case | Skill | Without | With | Fired | Date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Codex CLI | gpt-6.3-astra | `shader-deterministic-utime-offscreen-capture` | realtime-shader-simulation-to-video-capture | 0.00 | 1.00 | 2/2 | 2026-12-15 |

## License

MIT
