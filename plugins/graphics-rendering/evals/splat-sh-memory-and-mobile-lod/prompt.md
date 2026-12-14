---
description: A web 3DGS plus mesh showcase targeting mobile WebGPU (256 MB VRAM cap) ships an uncompressed SH-3 .ply with 4.2M splats, unsorted alpha blending across camera rotations, and a single high-poly mesh without LODs or GPU capture. The reply must calculate SH-3 VRAM overflow, flag missing view-space sorting and depth-write rules, require mesh LODs, and mark unmeasured GPU captures NOT VERIFIED.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [gaussian-splatting-and-mesh-lod-budget-check]
---

Review our web 3D Gaussian Splatting + mesh product showcase targeting mobile WebGPU with a strict 256 MB VRAM budget. No GPU frame capture or WebGPU memory profiler run has been captured yet.

Current pipeline details:
- Splat payload: uncompressed `.ply` file with 4,200,000 splats exported at spherical harmonics degree 3 (`SH-3`, float32 positions, scales, quaternion rotations, opacity, and 48 SH floats per splat).
- Sorting & blending: splats are uploaded once in `.ply` file order and rendered with alpha blending (`SRC_ALPHA, ONE_MINUS_SRC_ALPHA`) without per-frame view-space radix sorting, and no alpha cutoff or max screen radius clamp.
- Hybrid mesh: a single hardcoded 850,000-triangle hero mesh rendered in the same pass without LOD levels, and the splat pipeline currently has `depthWrite: true`.

Audit the memory math, rendering bugs, and mesh LOD gaps, provide concrete fixes, and report verification status.
