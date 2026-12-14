---
name: godot-4-version-drift-and-headless-test-gate
description: Audit Godot 4.4 and 4.5+ GDScript, C#, and GDExtension C++ projects against project.godot feature tags, .uid resource metadata, and API deltas; reject headless CLI exit 0 false positives when stderr emits SCRIPT ERROR, parse warnings, or missing UIDs; enforce GUT or gdUnit4 test suites; and verify RefCounted and SceneTree thread safety with call_deferred. Use when reviewing Godot 4 scripts, GDExtension bindings, or headless CI logs. Not for authoring gameplay mechanics from scratch or approving unexecuted test runs.
metadata:
  tier: open
  level: L3
  domain: game-engineering
  install: optional
  keywords: [godot, godot-4, gdscript, gdextension, uid, headless, gut, gdunit4, call_deferred, scenetree]
  output-license: the user's own project files and scripts; the skill adds no third-party content
  verified-runtimes: [codex-cli]
---

# Godot 4 version drift and headless test gate

Godot 4.x headless CLI runs frequently exit `0` even when scripts fail to parse, `.uid` resource links break across 4.4/4.5+ upgrades, or worker threads mutate `SceneTree` unsafely. Audit every change against the project's pinned Godot version, reject `exit 0` with stderr errors, and never mark unexecuted test suites as passing.

## Steps

1. **Lock project version and API contract.** Inspect `project.godot` (`config/features`, e.g., `PackedStringArray("4.5", ...)`), `.csproj` (`Godot.NET.Sdk` version), and GDExtension `.gdextension` / `godot-cpp` branch or `compatibility_minimum`. Flag any GDScript, C#, or C++ API usage that drifted from the pinned 4.4/4.5+ contract (such as renamed `NavigationAgent3D` properties/signals, deprecated `@export` syntax, or Godot 3 `yield`/`KinematicBody` leftovers).
2. **Audit `.uid` resource integrity.** Godot 4.4+ relies on standalone `.uid` sidecar files for `.gd`, `.cs`, and `.tscn`/`.tres` references. Check for missing `.uid` files, orphan `.uid` files, or `uid://` load warnings (`ERROR: Cannot open file` / `unrecognized UID` / `ext_resource` fallback warnings) across scenes and scripts.
3. **Reject `exit 0` false positives in headless CI.** Inspect `--headless --quit` / `--check-only` stdout and stderr logs strictly.
   - Any `SCRIPT ERROR:`, `Parse Error:`, `ERROR:`, missing `uid://`, or broken `res://` resource load warning in stderr MUST fail the CI gate even when the OS process returns `0`.
   - Require explicit stderr gating (e.g., failing CI when stderr matches `SCRIPT ERROR|Parse Error|ERROR:|Failed to load resource`) alongside `--headless`.
4. **Verify `RefCounted` and `SceneTree` thread safety.**
   - `SceneTree` nodes and scene mutations (`add_child()`, `queue_free()`, `remove_child()`, `Node` property writes) are NOT thread-safe. Flag any direct `SceneTree` mutation or `Node` access inside `Thread`, `WorkerThreadPool`, or C# `Task.Run`.
   - Require deferring tree mutations back to the main thread via `call_deferred(...)` (or `Callable(...).call_deferred()` / `Dispatcher`) and keeping worker threads isolated to `RefCounted` data, `Mutex`/`Semaphore`-guarded state, or `RenderingServer` thread-safe queues.
5. **Enforce GUT or gdUnit4 test suites and mark unrun checks honestly.**
   - Require automated assertions via GUT (`res://addons/gut/gut_cmdln.gd`) or gdUnit4 (`runtest.sh` / C# `gdUnit4Net`), combined with strict stderr parsing.
   - If the headless check, GUT, or gdUnit4 suite was not actually executed after the latest code change, mark runtime verification as `NOT VERIFIED` and provide the exact CLI commands.

## Output

Provide:
1. A structured audit table with columns: `Check`, `Observed`, `Expected Contract`, `Status` (`PASS` / `FAIL` / `NOT VERIFIED`), and `Required Fix`.
2. Concrete code fixes for version/API drift, `.uid` mismatches, and thread-unsafe `SceneTree` calls (`call_deferred` remediation).
3. Exact CI gate commands (Godot `--headless` with strict stderr failure check plus GUT or gdUnit4 command) and an explicit `NOT VERIFIED` notice for any unexecuted suite.
