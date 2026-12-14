---
name: lua-luau-runtime-and-hotreload-safety
description: Audit Lua 5.1, Lua 5.4, LuaJIT, and Roblox Luau scripts and C-API hosts for 1-based indexing errors, undefined #t length on sparse or nil-hole tables, C-API stack imbalance (lua_gettop, lua_checkstack/luaL_checkstack, lua_pop, GC pinning via luaL_ref), hot-reload global and upvalue state contamination, and Luau --!strict type refinement vs dynamic metatable pitfalls. Use when reviewing embedded Lua/Luau modules, C host bindings, or hot-reload lifecycles. Not for executing unprovided benchmarks or fabricating runtime or performance measurements.
metadata:
  tier: open
  level: L2
  domain: systems-engineering
  install: optional
  keywords: [lua, luau, c-api, sparse-table, lua-checkstack, hot-reload, upvalue, gc-pinning, strict-types]
  output-license: the user's own source and audit results; the skill adds no third-party content
  verified-runtimes: [codex-cli]
---

# Lua and Luau Runtime and Hot-Reload Safety

Embedded Lua (5.1/5.4/LuaJIT) and Luau runtimes fail quietly on sparse sequence lengths, unbalanced C-API stacks, GC-collected unanchored references, and leaked globals across module reloads. Audit both script and C-host boundaries against exact language invariants and mark unexecuted runtime tests or benchmarks `NOT VERIFIED`.

## Audit Scope and Steps

1. **Identify runtime dialect and evidence status**:
   - Record target runtime (`Lua 5.1`, `Lua 5.4`, `LuaJIT`, or `Roblox Luau`), host binding layer (`lua.h`/`lauxlib.h` C-API, `sol2`, `mlua`), and whether runtime tests or benchmarks were supplied or unexecuted.
2. **1-based array indexing and `#t` sparse/nil-hole tables**:
   - Check for 0-based indexing (`t[0]`), off-by-one loops (`for i = 0, #t`), and assigning `nil` inside a sequence (`t[k] = nil` for `k < #t`).
   - In Lua/Luau, `#t` is only well-defined for a sequence without internal `nil` holes; setting `t[2] = nil` creates a sparse table where `#t` can return any border index (or miss trailing elements during `for i = 1, #t` traversal).
   - Require `table.remove(t, idx)` to compact sequences, explicit `{ items = ..., count = n }` length tracking, or a sentinel object when holes are intentional (and `next` traversal when key order does not matter).
3. **Lua C-API stack discipline and GC pinning**:
   - Verify `lua_gettop(L)` entry-to-exit balance on every normal and early-return path (C functions returning `n` results must leave exact stack delta `+n` or reset via `lua_settop(L, base)`).
   - Flag loops pushing values onto `L` without calling `lua_checkstack(L, needed)` or `luaL_checkstack(L, needed, msg)` and without popping per-iteration values (`lua_pop(L, count)`). Explicitly state both failure modes: unchecked, unpopped loop pushes cause **cumulative stack growth and eventual Lua stack overflow** (default `LUA_MINSTACK` is 20 slots; exhausting stack headroom triggers silent memory corruption or runtime panic), AND leftover values shift relative negative stack indices (corrupting targets such as `-2`) and break the `lua_gettop(L)` return balance.
   - Flag holding `lua_tolstring` / `lua_topointer` / `lua_touserdata` pointers across stack pops or C calls that can trigger garbage collection; require pinning Lua objects in the registry (`luaL_ref(L, LUA_REGISTRYINDEX)` / `luaL_unref`) or copying string bytes immediately.
   - Watch Lua 5.4 specifics: `lua_toclose` / `<close>` variables unwind on error, and `lua_getiuservalue` / `lua_newuserdatauv` slot counts must match.
4. **Hot-reload upvalue and global state contamination**:
   - Flag scripts that mutate `_G` (or shared `_ENV` / `shared` tables) or cache callbacks/handles in module-level globals across hot-reloads without teardown, reset, or versioning. Reloading a module via `package.loaded[name] = nil; require(name)` leaves stale `_G` entries, old closures capturing outdated upvalues, and dangling event listeners.
   - Require module-local state tables, explicit `on_unload` / `dispose` hooks that unbind listeners and clear `luaL_unref` handles before reload, or structured state-migration tables passed between module generations.
5. **Luau `--!strict` type refinement vs dynamic metatable pitfalls**:
   - Check `--!strict` modules for unsound casts (`:: any`), unguarded `setmetatable` mutations after type inference, `__index` metatable lookups returning `nil` or dynamic types bypassed by structural table annotations, and missing `typeof(...)` / `if x ~= nil` refinements required by the Luau type solver.
6. **Strict non-fabrication rule**:
   - NEVER fabricate Lua runtime execution outputs, GC pause timings, frame times, or benchmark numbers when no test or benchmark output was supplied.
   - Mark every unexecuted runtime check, C-host test, `luau-analyze` run, and benchmark explicitly as `NOT VERIFIED`.

## Required Output

Present a structured findings table with these exact columns:

| Check | Severity | Symbol/Location | Verdict | Verification Command |
| --- | --- | --- | --- | --- |

- `Severity`: `CRITICAL`, `HIGH`, `MEDIUM`, `LOW`, or `INFO`.
- `Verdict`: `FAIL`, `PASS`, or `NOT VERIFIED`.
- Below the table, provide:
  1. Concrete code fix for every `FAIL` item (sequence compaction/count tracking, C-API `luaL_checkstack` + `lua_pop` + `lua_gettop` balance + stack overflow prevention, and hot-reload state isolation/teardown).
  2. Explicit `NOT VERIFIED` section listing unexecuted runtime tests, C-API host checks, `luau-analyze` checks, and runtime benchmarks.
