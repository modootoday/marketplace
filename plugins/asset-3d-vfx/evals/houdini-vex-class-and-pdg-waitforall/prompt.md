---
description: A Houdini VEX Attribute Wrangle running over Points reads an unprefixed myVector (implicitly float), writes to C:\Temp\sim_$F4.bgeo.sc, and sits inside a PDG/TOPs graph where a downstream ROP Fetch triggers before upstream wedge tasks synchronize (missing waitforall). The reply must catch the implicit float coercion, hardcoded Windows path, missing waitforall barrier, and mark hython/TOPs cooks NOT VERIFIED.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [houdini-vex-pdg-procedural-pipeline-check]
---

Audit our Houdini SOP/VEX + PDG/TOPs setup below. We have not run a `hython` cook or live TOPs cook on the farm yet.

1. SOP `Attribute Wrangle` (`Run Over: Points`):
```c
vector vel = @myVector;
@P += vel * @TimeInc;
@outSpeed = length(vel);
```
(Note: upstream geometry stores `myVector` as a 3-float `point` vector attribute.)

2. PDG / TOPs graph:
- `wedge1` (creates 8 wedge work items varying `@seed` and `@drag`) -> `ropgeometry1` (caches simulation frames to `C:\Temp\sim_$F4.bgeo.sc`) -> `ropfetch1` (triggers composite/render ROP immediately downstream of `ropgeometry1`, with no `waitforall` or partitioner TOP between `ropgeometry1` and `ropfetch1`).

Identify all VEX type-binding issues, path portability/collision bugs, and PDG synchronization hazards, provide concrete fixes, and state what remains unverified.
