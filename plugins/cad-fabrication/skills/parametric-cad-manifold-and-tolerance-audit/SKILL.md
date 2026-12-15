---
name: parametric-cad-manifold-and-tolerance-audit
description: Audit parametric CAD scripts in CadQuery, OpenSCAD, and Python-to-STEP/STL for non-manifold boolean shells, coplanar z-fighting, insufficient thin-wall thickness, unsupported overhangs above 45 degrees, unit and tolerance-stack clearance errors, sharp internal corners, and unclosed STL or B-rep edges. Use when reviewing CadQuery, OpenSCAD, or programmatic STEP/STL geometry scripts before 3D printing or CNC machining. Not for verifying exported STEP assembly occurrence counts or transforms against viewer screenshots without fabrication tolerances (step-assembly-export-fidelity-check), or multi-axis CAM toolpath G-code collision gating.
metadata:
  tier: open
  level: L3
  domain: cad-fabrication
  install: optional
  keywords: [cad, cadquery, openscad, step, stl, manifold, tolerance-stack, dfm, thin-wall, fillet]
  output-license: "the user's own parametric CAD scripts and geometry definitions; the skill adds no third-party content"
  verified-runtimes: [codex-cli]
---

# Parametric CAD Manifold and Tolerance Audit

Parametric CAD scripts frequently emit non-manifold B-rep shells from coplanar boolean faces, unprintable sub-perimeter ribs, zero-clearance mating pins/bores that bind off the printer or mill, and sharp internal load corners that delaminate under tension. Audit geometry operations, DFM wall/overhang rules, and tolerance stacks directly in the source script before export.

## Steps

1. **Eliminate non-manifold booleans, coplanar z-fighting, and zero-thickness contacts.**
   - Inspect `.cut()`, `.fuse()`, `difference()`, and `union()` operations for exact coplanar boundaries (for example, a cut tool extruded from `z=0` to exact `plate_thickness` or flush face mating). Require explicit tool overshoot (`0.1` to `0.5 mm` past entry/exit faces on cuts, or `0.01` to `0.05 mm` penetration on unions) and flag zero-thickness edge/vertex tangencies.
   - Require explicit B-rep validity (`val().isValid()` / `BRepCheck_Analyzer`) and closed shell (`isClosed()` / watertight STL) verification before export.
2. **Enforce process thin-wall minimums.**
   - Require structural walls and stiffening ribs `>= 1.2 mm` for FDM 3D printing (`>= 3` perimeters at `0.4 mm` nozzle width) or `>= 0.8 mm` for CNC/sheet machining. Flag any wall, flange, or rib below the process threshold.
3. **Audit >45-degree overhangs and sharp internal stress/tool corners.**
   - Flag unsupported horizontal overhangs or steep slopes `> 45 deg` from vertical that lack self-supporting `45 deg` chamfers or teardrop holes.
   - Flag sharp `90 deg` internal corners on load-bearing brackets/ribs and require stress-relief fillets (`R >= 1.0 mm` for printed brackets, or `>=` endmill radius for CNC pockets).
4. **Verify unit consistency and mating tolerance-stack clearances.**
   - Confirm consistent dimensional units (`mm` vs `in`) across imports, fastener tables, and motor standards (e.g., NEMA-17 `31.0 mm` bolt pitch and `22.0 mm` pilot bore).
   - Flag zero-clearance nominal mating (`slot == pin` or `boss_od == bore_id`) and enforce explicit clearance (`0.2` to `0.3 mm` diametral/radial slip fit for FDM, or ISO fit tolerance for machined parts) accounting for tolerance stackup.

## Quarantine rules

- Never claim a script produces a valid manifold B-rep, watertight STL, or printable slice unless the OCCT kernel check, mesh watertightness check, and slicer/DFM run actually executed on the final edited geometry.
- List every unexecuted headless OCCT B-rep check, watertight mesh check, and slicer preview explicitly under section `4.` using the exact literal token `NOT OBSERVED / NOT VERIFIED`.

## Output

Deliver strictly 4 numbered top-level sections starting literally with `1.`, `2.`, `3.`, and `4.` (do NOT use `#` or `##` Markdown headings like `## 1.`), in plain ASCII only, with NO 5th numbered section, NO trailing disposition heading, and NO concluding status line after section 4:

1. Findings and defect inventory (feature/parameter, observed geometry or value, DFM/manifold rule violated, failure mode).
2. Concrete CadQuery/OpenSCAD code fixes (boolean overshoot, rib thickness, clearance tolerance offset, and internal stress-relief fillet).
3. Verification commands (exact headless Python/OCCT B-rep `isValid`/`isClosed` check, watertight STL check, and slicer CLI checks to run locally).
4. Unexecuted runtime quarantine (`NOT OBSERVED / NOT VERIFIED` items and exact gaps until executed).
