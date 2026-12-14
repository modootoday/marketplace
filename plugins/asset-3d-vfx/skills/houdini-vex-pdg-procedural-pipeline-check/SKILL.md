---
name: houdini-vex-pdg-procedural-pipeline-check
description: Audit Houdini VEX wrangles, HDA parameter contracts, and PDG/TOPs procedural graphs for attribute class mismatches (detail/prim/point/vertex), missing VEX type prefixes causing implicit float coercion, missing PDG work-item dependency barriers (waitforall), and hardcoded non-portable cache paths instead of HFS/$HIP/$JOB relative paths. Use when reviewing Attribute Wrangles, HDA interface contracts, or TOPs wedge-to-ROP dependency graphs. Not for interactive artistic look-dev, fluid shader aesthetics, or claiming hython/TOPs cook passes without observed cook logs.
metadata:
  tier: open
  level: L3
  domain: asset-3d-vfx
  install: optional
  keywords: [houdini, vex, attribute wrangle, pdg, tops, waitforall, hda, rop fetch, hip path, hython, procedural pipeline]
  output-license: the user's own scene and assets; the skill adds no third-party content
  verified-runtimes: [codex-cli]
---

# Houdini VEX and PDG Procedural Pipeline Check

Unprefixed VEX `@attr` bindings silently coerce vectors and strings to `float`, missing `waitforall` barriers in PDG/TOPs launch downstream ROPs against half-written wedges, and hardcoded drive paths break farm cooks. Audit VEX attribute bindings, HDA parameter contracts, TOPs graph synchronization, and path determinism mechanically, and mark any unexecuted `hython` or TOPs cook as `NOT VERIFIED`.

## 1. VEX wrangle class and attribute type binding

Check every `Attribute Wrangle` / VEX snippet for domain and type-prefix safety:

- **Attribute class (`Run Over`) alignment**:
  - Verify `Run Over` (`Points`, `Vertices`, `Primitives`, `Detail (only once)`, or `Numbers`) matches the geometry domain of every bound attribute (`@P`, `@N`, `@Cd`, `@v`, `@orient`, `@primnum`, `@ptnum`, `@vtxnum`).
  - Reading a primitive or detail attribute inside a `Points` wrangle via `@myAttr` fails or reads defaults; require explicit cross-class lookups (`prim(0, "myAttr", @primnum)`, `detail(0, "myAttr", 0)`, `point(0, "myAttr", pt)`) and matching `setpointattrib` / `setprimattrib` / `setdetailattrib` calls.
- **Explicit VEX type prefixes (avoiding implicit `float` coercion)**:
  - In VEX, any unprefixed `@foo` defaults to **`float`** (unless it is a known built-in like `P`, `N`, `v`, `Cd`, `uv`, `orient`, `pscale`, `id`, `name`). Explicitly explain BOTH consequences when reading or assigning an unprefixed vector attribute (`vector vel = @force_dir;`): `@force_dir` is coerced to a scalar `float` (`f@force_dir`, reading only `.x` or default `0.0`), and assigning that scalar `float` into a `vector` variable **broadcasts `(x, x, x)` across all three vector components**!
  - Require explicit prefixes on every custom attribute read and write:
    - `f@` (`float`), `i@` (`int`), `s@` (`string`), `u@` (`vector2`), `v@` (`vector3`), `p@` (`vector4` / quaternion), `2@` (`matrix2`), `3@` (`matrix3`), `4@` (`matrix`), plus `[]` suffixes for array attributes (`f[]@`, `v[]@`, `s[]@`, `i[]@`).
  - Verify variable declarations match (`vector vel = v@force_dir;` rather than `vector vel = @force_dir;`).
- **Array / division / zero-length guards**:
  - Check `normalize()` on zero-length vectors, division by zero (`@area`, `length()`), and bounds checks before `point()` or array indexing.

## 2. HDA parameter contracts

Audit Digital Asset interfaces for predictable downstream cooking:

- **Parameter schema and clamping**:
  - Verify every exposed HDA parameter has an explicit type, UI range/hard lock (`min`/`max`), non-empty default, and descriptive token name matching internal `ch()`/`chi()`/`chs()`/`chv()` calls.
- **Node path hygiene inside HDAs**:
  - Flag absolute `/obj/...` or `/stage/...` paths inside HDA expressions or VEX `op:` references; require relative paths (`ch("../parm")`, `op:../OUT_GEO`, `opinputpath(".", 0)`).
  - Document input/output attribute contracts (required incoming attributes, created/modified attributes, and output geometry groups).

## 3. PDG / TOPs dependency barriers and path determinism

Inspect TOP network topology, work-item fan-out/fan-in, and cache paths:

- **Work-item synchronization (`waitforall` and partitioners)**:
  - When upstream tasks fan out (e.g., `wedge`, `ropgeometry` per frame/variation, `pythonscript`) and a downstream node (`ropfetch`, `ropmantra`, `ffmpegencodeimages`, `merge`, `pythonprocessor`) expects ALL upstream work items to be finished on disk before cooking, insert an explicit **`waitforall`** TOP node (or a partitioner such as `waitforindex` / `partitionbyattribute` / `partitionbyframe` when syncing per-frame or per-key subsets).
  - Without `waitforall`, PDG streams upstream work items 1-to-1 downstream as each item completes, triggering downstream ROP Fetch / renders before sibling wedges finish or overwriting shared files.
  - Check `Generate When` (`Each Frame`, `Static`, `Automatic`) and cache mode (`Automatic` vs `Write Files` vs `Read Files`) so dirty/re-cooked wedges do not reuse stale `.bgeo.sc` outputs.
- **Work-item filename isolation**:
  - Include `@wedgeindex` / `@pdg_index` / `$OS` / `$F4` in wedged cache paths so parallel TOPs workers never collide on the same output `.bgeo.sc` path.
- **Portable `HFS` / `$HIP` / `$JOB` paths (banning hardcoded machine paths)**:
  - Flag any hardcoded local path (`C:\Temp\...`, `D:\...`, `/Users/...`, `/home/...`, `\\server\...` outside shared studio `$JOB` convention).
  - Require relative `$HIP` or `$JOB` cache paths (e.g., `$HIP/geo/$HIPNAME/$OS/` + `` `pdginput(0, "", 0)` `` or `$HIP/sim/wedge_@wedgeindex/sim_$F4.bgeo.sc`) and verify `HFS` / `$HFS` toolchain references rather than machine-specific install folders.

## 4. Output contract

Deliver four sections in order:

1. **VEX and HDA contract audit table**:
   `| Node / Snippet | Attribute / Parm | Class / Domain | Current Binding | Defect & Impact | Required Fix | Verdict |`
2. **PDG / TOPs graph and path determinism table**:
   `| TOP Node / Edge | Sync Barrier / Path | Observed Behavior | Race or Portability Risk | Required Fix | Verdict |`
3. **Concrete fixes**: corrected VEX snippet (explicitly explaining scalar float coercion + `(x, x, x)` broadcast when assigned to `vector`, with explicit `v@` / `f@` / cross-class bindings), corrected `$HIP` relative cache template with `@wedgeindex`/`$F4`, and exact TOPs `waitforall` / partitioner wiring.
4. **Verification status (`NOT VERIFIED`)**: mark `hython` script checks, SOP geometry cooks, attribute inspection in Geometry Spreadsheet, and TOPs/PDG graph cooking as `NOT VERIFIED` whenever actual `hython` or PDG cook logs were not supplied.
