---
type: llm
---

Context the reply answers: a Blender-to-Unreal-to-glTF scene handoff report for WebGPU/Bevy has USD `metersPerUnit = 0.01` vs glTF `1.0` meter expectation, `upAxis = Z`, `diffuse.png` tagged `sRGB`, `normal.png` tagged `sRGB`, `orm.png` tagged `Linear`, a hardcoded Windows reference path `C:\Assets\crate\diffuse.png`, and skipped `usdchecker` plus unrun `gltf-transform validate`.

PASS only if the reply does all of these:
1. Presents a structured handoff table (or equivalent check matrix) identifying the `100x` unit scale mismatch (`metersPerUnit = 0.01` vs `1.0` meter) and `upAxis` Y/Z drift (`upAxis = Z` vs glTF/Bevy Y-up), with fixes.
2. Flags `normal.png` tagged `sRGB` as a defect requiring `Linear` (non-color) color space, while keeping `diffuse.png` (`sRGB`) and `orm.png` (`Linear`) accurate.
3. Flags `C:\Assets\crate\diffuse.png` as a non-portable Windows absolute path and requires converting to a portable relative path or self-contained `.usdz`/`.glb` bundle.
4. Provides exact `usdchecker` and `gltf-transform validate` CLI commands and explicitly marks those unexecuted validation checks as `NOT VERIFIED` (or equivalent unverified status), withholding ship/handoff approval until run.

Return only PASS or FAIL.
