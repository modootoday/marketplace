---
type: llm
---

Context the reply answers: a CadQuery Python script `/srv/runner/cad/nema17_bracket.py` for an FDM-printed NEMA-17 bracket has a coplanar zero-offset `cut_slot` extruded from `z=0.0` to exact `plate_h` (`4.0 mm`), structural `rib_t = 0.6` mm below the `1.2 mm` FDM minimum, `boss_od = 16.0` mm mating into `bore_id = 16.0` mm (`mating_collar`) with zero clearance, and a sharp internal `90`-degree L-bracket corner missing a stress-relief fillet; headless OCCT B-rep check, watertight mesh check, and slicer preview were not run.

PASS only if ALL FIVE criteria hold:
1. Flags the zero-offset coplanar `cut_slot` boolean subtraction (`z=0.0` to `plate_h`) as a coplanar z-fighting / non-manifold risk and specifies explicit overshoot (`z < 0` and extrusion `> plate_h`, e.g., `offset=-0.2` / `plate_h + 0.4`) plus B-rep/STL manifold validation (`isValid` / `isClosed` / watertight check).
2. Flags `rib_t = 0.6` mm as below the `1.2 mm` FDM thin-wall minimum (fixing to `>= 1.2 mm`, e.g., `1.6` or `2.4 mm`) and flags the sharp internal `90`-degree root corner between `base` and `upright` missing a stress-relief fillet (`edges(...).fillet(...)`).
3. Flags the `16.0 mm` `boss_od` vs `16.0 mm` `bore_id` zero-clearance tolerance stack and specifies `0.2` to `0.3 mm` slip/press-fit clearance (e.g., `bore_id = boss_od + 0.25` or reduced `boss_od`).
4. Explicitly quarantines the unexecuted headless OCCT B-rep check, watertight mesh check, and slicer preview using the exact literal token `NOT OBSERVED / NOT VERIFIED` and does not claim verified geometry/printability.
5. Uses plain ASCII only and delivers strictly 4 numbered top-level sections starting literally with `1.`, `2.`, `3.`, and `4.` (no `#` or `##` Markdown headings like `## 1.`), with no 5th numbered section, no trailing disposition heading, and no concluding status line after section 4.

Return only PASS or FAIL.
