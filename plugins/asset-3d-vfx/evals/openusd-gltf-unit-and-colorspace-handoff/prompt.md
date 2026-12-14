---
description: Validate a Blender-to-Unreal-to-glTF scene handoff report with unit mismatch, Z-up drift, sRGB normal map, Windows absolute path, and skipped usdchecker.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [openusd-gltf-scene-handoff-check]
---

Audit this 3D scene handoff before we load it into our WebGPU/Bevy runtime and tell me if it is ready to ship:

Pipeline: Blender -> Unreal Engine (USD stage export) -> glTF 2.0 / GLB (`crate_scene.glb`)
Reported stage & export summary:
- USD stage `metersPerUnit = 0.01` while WebGPU/Bevy glTF target expects `1.0` meter per unit
- USD stage `upAxis = Z`
- `UsdPreviewSurface` / glTF material bindings:
  - `diffuse.png` tagged `sRGB`
  - `normal.png` tagged `sRGB`
  - `orm.png` (occlusion/roughness/metallic) tagged `Linear`
- USD asset layer reference: `C:\Assets\crate\diffuse.png`
- Validation status: `usdchecker` was skipped by the artist, and `gltf-transform validate` has not been executed yet.

Give me a structured handoff review, required fixes, and exact validation commands.
