---
type: llm
---

Context the reply answers: a Houdini `Attribute Wrangle` running over `Points` reads `@myVector` without a `v@` prefix (coercing it to `float`) and writes `@outSpeed` without `f@`; a PDG/TOPs network chains `wedge1` -> `ropgeometry1` (writing `C:\Temp\sim_$F4.bgeo.sc` without `$HIP` or `@wedgeindex`) -> `ropfetch1` with no `waitforall` or partitioner TOP between them. Neither `hython` nor a live TOPs cook has been run.

PASS only if the reply does all of these:
1. Catches the VEX implicit `float` coercion on unprefixed `@myVector` (`vector vel = @myVector;` reads a float and promotes `(x, x, x)` instead of reading the 3D vector) and fixes it to `v@myVector` (and recommends explicit `f@outSpeed` for clarity).
2. Flags the hardcoded non-portable Windows path `C:\Temp\sim_$F4.bgeo.sc` AND the missing `@wedgeindex` / `@pdg_index` token (which causes all 8 wedges to overwrite the same file), replacing it with a `$HIP`/`$JOB` relative per-wedge path such as `$HIP/sim/wedge_@wedgeindex/sim_$F4.bgeo.sc`.
3. Flags the missing PDG/TOPs synchronization barrier (`waitforall` TOP or appropriate partitioner like `waitforindex`/`partitionbyattribute`) between `ropgeometry1` and `ropfetch1`, explaining that downstream `ropfetch1` will fire per upstream work item before all upstream wedge tasks finish.
4. Outputs structured VEX and PDG audit tables with concrete fixes.
5. Explicitly marks `hython`, SOP geometry evaluation, and PDG/TOPs cook verification as `NOT VERIFIED`.
