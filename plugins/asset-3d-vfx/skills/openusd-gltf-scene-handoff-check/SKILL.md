---
name: openusd-gltf-scene-handoff-check
description: Validate cross-DCC and engine scene handoffs between OpenUSD (.usda, .usdc, .usdz) and glTF/GLB (2.0) across Blender, Unreal Engine, and WebGPU or Bevy - stage metersPerUnit scale, upAxis orientation, UsdPreviewSurface vs PBR metallic-roughness texture color spaces, layer and asset path portability, and usdchecker or gltf-transform verification status. Use when exporting or inspecting a 3D scene handoff report between tools and engines. Not for modeling, re-authoring shaders, or signing off unexecuted validator runs.
metadata:
  tier: open
  level: L3
  domain: asset-3d-vfx
  install: optional
  keywords: [openusd, usdz, gltf, glb, usdchecker, gltf-transform, metersPerUnit, upAxis, colorspace, handoff]
  output-license: the user's own scene and assets; the skill adds no third-party content
  verified-runtimes: [codex-cli]
---

# OpenUSD and glTF scene handoff check

Cross-tool scene handoffs between Blender, Unreal Engine, and WebGPU or Bevy frequently break silently on unit scale, up-axis orientation, texture color space tagging, and machine-local asset references. Audit every contract boundary with explicit numbers and never mark skipped validator runs as passing.

## Steps

1. **Identify source and target contract.** Record the source DCC or export stage (for example Blender or Unreal Engine `.usda`/`.usdc`/`.usdz`) and the target runtime (for example Unreal Engine, glTF `2.0` / GLB, WebGPU, or Bevy). Note the required glTF `2.0` baseline: `1.0` meter per unit, `Y`-up, right-handed coordinates, and PBR metallic-roughness color spaces.
2. **Audit stage units and up-axis.**
   - `metersPerUnit`: compare stage metadata (`0.01` centimeter scale in Unreal/Maya exports vs `1.0` meter scale in Blender/glTF/Bevy). Flag any `0.01` vs `1.0` mismatch as a critical `100x` scale drift and specify the exact scale normalization or export unit setting needed.
   - `upAxis`: compare stage `upAxis` (`Z` in Blender/Unreal vs `Y` in standard USD/glTF `2.0`/Bevy). Flag `Y`/`Z` drift and verify whether the exporter bakes axis conversion on export or leaves rotated root transforms.
3. **Audit material and texture color spaces.** Map `UsdPreviewSurface` inputs to glTF `2.0` PBR metallic-roughness textures:
   - `diffuseColor` / `baseColorTexture` (albedo): must be `sRGB`.
   - `normal` / `normalTexture`, `roughness`, `metallic`, `occlusion` / packed `ORM` (`metallicRoughnessTexture` + `occlusionTexture`): must be `Linear` (raw / non-color data).
   - Flag any normal, roughness, metallic, or ORM map tagged `sRGB` as a critical shading defect because gamma decoding warps tangent vectors and surface response.
4. **Audit USD composition and asset path portability.** Inspect `subLayers`, `references`, `payload`, and shader asset texture paths. Reject machine-local absolute paths (such as `C:\...`, `/Users/...`, `/home/...`) or external references missing from a `.usdz` or `.glb` bundle. Require portable relative paths (for example `./textures/...`) or self-contained packaging.
5. **Check validator execution and mark unrun tools honestly.**
   - Require `usdchecker <stage_path>` for OpenUSD / `.usdz` compliance and `gltf-transform validate <asset.glb>` (plus `gltf-transform inspect <asset.glb>` or `usdcat` when inspecting metadata) for glTF `2.0`.
   - If a validator was skipped, failed to run, or no validator output was provided, mark that check `NOT VERIFIED` and provide the exact CLI command to execute. Never infer a pass from export success or visual preview alone.

## Output

Provide:
1. A structured handoff table with columns: `Check`, `Source / Observed`, `Target Contract`, `Status` (`PASS` / `FAIL` / `NOT VERIFIED`), and `Impact & Required Fix`.
2. A prioritized blocker list covering scale (`100x`), axis drift, color-space bugs, and non-portable paths.
3. Exact `usdchecker` and `gltf-transform validate` commands for every `NOT VERIFIED` check, plus an explicit statement withholding final handoff approval until those validators pass.
