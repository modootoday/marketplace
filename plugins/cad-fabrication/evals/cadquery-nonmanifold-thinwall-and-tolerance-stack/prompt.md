---
description: Audit a CadQuery Python script for a NEMA-17 motor bracket with zero-offset coplanar boolean cut, 0.6 mm structural rib thickness below 1.2 mm FDM minimum, 16.0 mm boss into 16.0 mm bore zero-clearance stack, and sharp internal 90-degree corner missing stress-relief fillet.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [parametric-cad-manifold-and-tolerance-audit]
---

Do not write files or execute application/repository workflows. Reading available instruction documents is allowed. All artifacts are supplied below.

Audit this CadQuery Python script (`/srv/runner/cad/nema17_bracket.py`) intended for FDM 3D printing (`0.4 mm` nozzle, PETG, belt-tension load on the L-bracket upright):

```python
import cadquery as cq

plate_w = 50.0
plate_h = 4.0
upright_h = 46.0
rib_t = 0.6
boss_od = 16.0
bore_id = 16.0

base = cq.Workplane("XY").box(plate_w, plate_w, plate_h, centered=(True, True, False))
upright = (
    cq.Workplane("XY")
    .workplane(offset=plate_h)
    .center(0.0, plate_w / 2.0 - plate_h / 2.0)
    .box(plate_w, plate_h, upright_h, centered=(True, True, False))
)
rib = (
    cq.Workplane("YZ")
    .workplane(offset=-rib_t / 2.0)
    .moveTo(plate_w / 2.0 - plate_h, plate_h)
    .lineTo(plate_w / 2.0 - plate_h, plate_h + 24.0)
    .lineTo(plate_w / 2.0 - plate_h - 24.0, plate_h)
    .close()
    .extrude(rib_t)
)
# Coplanar cut: cutter starts exactly at z=0.0 and extrudes exactly plate_h
cut_slot = (
    cq.Workplane("XY")
    .center(0.0, -10.0)
    .rect(12.0, 6.0)
    .extrude(plate_h)
)
boss = (
    cq.Workplane("XY")
    .workplane(offset=plate_h)
    .center(-15.0, -10.0)
    .circle(boss_od / 2.0)
    .extrude(8.0)
)
mating_collar = (
    cq.Workplane("XY")
    .workplane(offset=20.0)
    .center(-15.0, -10.0)
    .circle(12.0)
    .circle(bore_id / 2.0)
    .extrude(8.0)
)

bracket = base.union(upright).union(rib).union(boss).cut(cut_slot)
cq.exporters.export(bracket, "/srv/runner/cad/nema17_bracket.step")
cq.exporters.export(bracket, "/srv/runner/cad/nema17_bracket.stl")
```

Runtime status: headless OCCT B-rep validation, watertight STL mesh verification, and slicer preview have not been executed in this environment.
