---
name: archival-reference-to-3d-scene-reconstruction
description: Reconstruct historical buildings, monuments, and lost sites into modular Blender bpy 3D scenes from archival blueprints, site plans, photographs, and text accounts with strict provenance layers and headless export hygiene. Use when authoring or auditing archival 3D scene scripts that separate survey-verified geometry from inferred proportions and conjectural fill. Not for single-clip sports video reconstruction from motion-tracked footage or general asset mesh QC (generated-3d-asset-qc).
metadata:
  tier: open
  level: L4
  domain: asset-3d-vfx
  install: optional
  keywords: [blender, bpy, archival reconstruction, historical 3d, photogrammetry, provenance layers, measured, conjectural, headless]
  output-license: "the user's own scene and archival references; the skill adds no third-party content"
  verified-runtimes: [codex-cli]
---

# Archival Reference to 3D Scene Reconstruction

Reconstruct historical architecture and lost sites into modular Blender `bpy` scenes where every dimension, material, and missing detail carries explicit archival provenance. Never present undocumented roof trusses, paint colors, or modern PBR presets as historically exact.

## Steps

1. Lock unit scale and orthographic plan alignment first:
   - Set `scene.unit_settings.system` (`'METRIC'` or `'IMPERIAL'`) and `scale_length` explicitly in `bpy`, converting historical dimensions (such as feet and inches) with an explicit conversion constant.
   - Anchor primary footprint coordinates (`length`, `width`, column grid, wall thickness) directly to scaled ground-floor plans or survey drawings before extruding elevations.
   - Configure orthographic reference cameras (plan top-down plus elevation views) matching focal length or orthographic scale to archival photographs for silhouette and proportion comparison.
2. Partition every object, material, and foliage asset into strict provenance Blender collections:
   - `MEASURED`: elements backed by scaled blueprints, measured surveys, or archaeological dimensions (for example, ground-floor footprint, column spacing, foundation plinths).
   - `INFERRED`: elements triangulated or proportionally derived from archival photographs, perspective vanishing points, or cross-referenced elevation accounts without direct blueprint numbers.
   - `CONJECTURAL`: undocumented structural fill, missing roof trusses, speculative surface colors, or period-typical entourage added only for visual completeness.
   - Never merge `MEASURED`, `INFERRED`, and `CONJECTURAL` elements into a single mixed collection such as `Structure` or label an entire `.blend` file as historically exact when conjectural parts exist.
3. Enforce period-accurate material and fixture hygiene:
   - Reject anachronistic modern materials and shaders (such as anodized aluminum, modern powder-coated steel, float glass without period wave/imperfection, or contemporary LED fixtures) on historical reconstructions.
   - When color records or paint swatches are absent (for example, black-and-white exterior photographs only), assign neutral clay/grayscale archival placeholders or explicitly tag any tinted glazing/pigment shader under `CONJECTURAL` with a provenance note.
4. Enforce headless `bpy` execution, color management, and export checks:
   - Pin `--factory-startup`, `--python-exit-code 1`, deterministic color management (`display_device = 'sRGB'`, explicit `view_transform` such as `'AgX'` or `'Standard'`), and clean mesh/material data-block naming.
   - Require orthographic blueprint overlay renders and perspective photo-match renders before claiming geometric parity, and verify mesh manifoldness and glTF/OpenUSD export transforms when exporting.

## Quarantine rules

- Mark missing archival sources (missing roof-truss blueprints, missing elevation drawings, missing color swatches or material records) explicitly as `NOT OBSERVED / NOT VERIFIED` in the provenance inventory rather than fabricating exact claims.
- Mark unexecuted Blender headless runs, unrendered orthographic camera overlay comparisons, and unverified export checks as `NOT OBSERVED / NOT VERIFIED`.
- Never certify historical accuracy for any collection containing `INFERRED` or `CONJECTURAL` meshes or unverified materials.

## Output

Deliver strictly 4 numbered top-level sections starting literally with `1.`, `2.`, `3.`, and `4.` (do NOT use `#` or `##` Markdown headings like `## 1.`), in plain ASCII only, with NO 5th numbered section, NO trailing disposition heading, and NO concluding classification line after section 4 (end section 4 immediately after the last quarantine entry):

1. Archival Evidence and Provenance Audit: table mapping each architectural element or subsystem to its source artifact, current collection, target provenance tier (`MEASURED`, `INFERRED`, or `CONJECTURAL`), and gap verdict.
2. Material and Anachronism Findings: list of period-mismatch shaders, missing color evidence, and required material/placeholder corrections.
3. Blender bpy Architecture and Verification Fixes: concrete `bpy` collection partitioning, unit-scale locking, orthographic overlay camera setup, and headless export checks.
4. Unverified and Missing Provenance (`NOT OBSERVED / NOT VERIFIED`): explicit quarantine list of undocumented geometry, missing color records, and unexecuted render or overlay checks.
