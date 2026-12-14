---
name: roblox-luau-client-server-and-parallel-audit
description: Audit Roblox Luau scripts for --!strict type safety vs unsafe any or metatable casts, server authority on RemoteEvent and RemoteFunction handlers (rejecting client-supplied prices, damage, or inventory counts, enforcing typeof checks, numeric bounds, and rate limiting), and Parallel Luau Actor, task.desynchronize(), task.synchronize(), and SharedTable write-before-sync safety. Use when reviewing Roblox server scripts, remote handlers, or Actor parallel workers. Not for designing game economy balance or signing off unexecuted Studio Playtests.
metadata:
  tier: open
  level: L3
  domain: game-engineering
  install: optional
  keywords: [roblox, luau, strict, remoteevent, remotefunction, parallel-luau, actor, task-desynchronize, sharedtable, server-authority]
  output-license: the user's own Roblox Luau scripts and modules; the skill adds no third-party content
  verified-runtimes: [codex-cli]
---

# Roblox Luau client-server and parallel audit

Roblox exploits commonly abuse `RemoteEvent` / `RemoteFunction` handlers that trust client-supplied prices, damage, or quantities, while Parallel Luau `Actor` scripts crash or race when mutating `Instance` properties inside `task.desynchronize()` before calling `task.synchronize()`. Audit every Luau script for strict typing, server-authoritative validation, and parallel synchronization safety, and never mark unexecuted Roblox Studio Playtests as verified.

## Steps

1. **Audit `--!strict` mode and type safety.**
   - Check the top-of-file directive (`--!strict` vs `--!nonstrict` / `--!nocheck` or omitted). Flag missing `--!strict` on server authority and shared module scripts.
   - Catch unsafe `:: any` type casts, untyped `setmetatable` escapes, or unvalidated dynamic table indexing (`rawget` / untyped dictionaries) that mask nil or type mismatches at runtime.
2. **Audit `RemoteEvent` and `RemoteFunction` server authority.**
   - Never trust client-supplied authoritative values (`itemCost`, `price`, `damage`, `reward`, `currency`, `inventoryCount`, `cooldown`). Explain the exact exploit outcome across ALL four bad numeric classes (`< 0`, `0`, `NaN`, and `+/-inf`): negative prices/quantities turn `balance - cost` into positive coin grants; zero price paired with large or infinite (`math.huge`) quantities yields free/infinite items; `-inf`/`inf` (`math.huge`) inputs produce infinite coins or bypass upper bounds; and `NaN` makes `total > balance` evaluate false to bypass payment checks. The server must look up canonical item catalogs, prices, and damage tables in server-only storage (`ServerScriptService` / `ServerStorage`).
   - Validate every argument received in `OnServerEvent` / `OnServerInvoke`:
     - Enforce `typeof(arg) == "..."` checks on every parameter.
     - Enforce numeric finiteness and bounds (`arg == arg` to reject `NaN`, `math.abs(arg) ~= math.huge` to reject `inf`, integer/min-max clamping such as `quantity >= 1 and quantity <= MAX_STACK and math.floor(quantity) == quantity`).
     - Enforce per-`Player` rate limiting / debounce (cleanup on `Players.PlayerRemoving` to prevent memory leaks) and server-side state ownership checks (distance, cooldown, currency balance, and inventory ownership).
3. **Audit Parallel Luau (`Actor`, `task.desynchronize()`, `task.synchronize()`, `SharedTable`).**
   - Code running under an `Actor` after `task.desynchronize()` executes in parallel and MUST NOT mutate `Instance` properties (`Part.Position`, `CFrame`, `Parent`, `SetAttribute`, `FireClient`, `DataStore` writes) or call unsafe DataModel APIs while desynchronized.
   - Flag any `Instance` write or unsafe API call inside `task.desynchronize()` as a critical parallel-safety error and require calling `task.synchronize()` before mutating `Instance` state.
   - Audit `SharedTable` reads/writes across `Actor` workers: verify `SharedTable.increment` / atomic updates or deterministic write-before-sync boundaries, and avoid assuming serial execution order without synchronization.
4. **Enforce verification boundaries.**
   - Luau static analysis (`luau-analyze` / Selene) and live Roblox Studio Playtest (multi-client `Local Server`, server-vs-client exploit fuzzing, and Actor stress test) cannot be inferred from reading code alone.
   - Mark unexecuted `luau-analyze`, Selene, and Roblox Studio Playtests as `NOT VERIFIED` and provide the exact checks required before shipping.

## Output

Provide:
1. A structured audit table with columns: `Check`, `Observed`, `Roblox Security / Parallel Contract`, `Status` (`PASS` / `FAIL` / `NOT VERIFIED`), and `Required Fix`.
2. Hardened `--!strict` Luau fixes: server-authoritative catalog lookup, `typeof`/NaN/bounds/rate-limit validation on `OnServerEvent`, and `task.synchronize()` placement before `Instance` mutation in `Actor` scripts.
3. Exact `luau-analyze` / Studio Playtest verification steps and an explicit `NOT VERIFIED` statement for unexecuted checks.
