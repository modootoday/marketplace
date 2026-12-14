# game-engines

## What it does

Audit Godot 4 version drift and headless test gates, Unity 6 DOTS/Burst and URP Render Graph passes, Bevy ECS schedules and wgpu buffer safety, and Roblox Luau client-server authority and Parallel Luau scripts.

## Runtime support

| Runtime | Supported | Measured on |
| --- | --- | --- |
| Claude Code | untested | - |
| Codex CLI | yes | 0.173.0 (`gpt-6.2-sol`) & 0.177.4 (`gpt-6.3-astra`), 20261214 (4 of 4 skills; see Verify) |
| Grok CLI | untested | - |
| Gemini CLI | untested | - |

Requirements: Nothing is required.

## Install

Claude Code:

```
claude plugin marketplace add modootoday/marketplace
claude plugin install game-engines@modootoday
```

Codex CLI:

```
codex plugin marketplace add https://github.com/modootoday/marketplace
codex plugin add game-engines@modootoday
```

## What it registers

| Kind | Name | Covers |
| --- | --- | --- |
| skill | `godot-4-version-drift-and-headless-test-gate` | Godot 4.4/4.5+ GDScript, C#, and GDExtension C++ audits against `project.godot` version and `.uid`/API deltas, rejecting headless `exit 0` false positives when stderr contains `SCRIPT ERROR` or missing UIDs, enforcing GUT/gdUnit4 suites, and checking SceneTree thread safety (`call_deferred`) |
| skill | `unity-6-dots-burst-and-urp-pass-audit` | Unity 6 DOTS/Entities (`ISystem`, `IJobChunk`, `RefRW<T>`/`RefRO<T>`, `EntityQuery`, `NativeArray`/`Allocator.TempJob` disposal) for pure Burst compatibility, job safety race hazards, and URP Render Graph (`RecordRenderGraph` vs deprecated `Execute`/`ScriptableRenderPass`) migration |
| skill | `bevy-ecs-schedule-and-wgpu-safety-check` | Rust Bevy 0.15/0.16+ audits pinned to `Cargo.lock` crate versions, disjoint `Query` filters (`Without<>` to prevent `B0001` panics), `Transform` propagation / `Result` system errors, `wgpu` 16/256-byte alignment and `COPY_DST` texture/buffer guards, and BRP inspection boundaries |
| skill | `roblox-luau-client-server-and-parallel-audit` | Roblox Luau `--!strict` typing vs unsafe `any`/metatable casts, server authority on `RemoteEvent`/`RemoteFunction` handlers (`typeof`, bounds, rate limiting), and Parallel Luau `Actor` / `task.desynchronize()` / `task.synchronize()` / `SharedTable` safety |

## Failure mode

None. This plugin registers no hooks and runs no commands of its own. It cannot block, slow
or interrupt anything.

## Configuration and how to disable

No configuration. Disable it the way your runtime disables plugins.

## Data written

None by the plugin. A skill that produces files writes them only where the user asks.

## Verify

Ask for something the plugin covers:

```
Godot 4.5 headless CLI exited 0 even though stderr printed a SCRIPT ERROR on NavigationAgent3D and a worker thread called add_child() directly on SceneTree. Can we pass CI?
```

The plugin ships an eval suite (`codex-plugin-eval.mjs plugins/game-engines`). Measured
20261214 on `codex-cli 0.173.0` (`gpt-6.2-sol` subject and judge, 3 votes); the score is the share
of runs that passed every grader, without the plugin and with it:

| Case | Skill | Without | With | Runs per arm |
| --- | --- | --- | --- | --- |
| `godot-headless-exit0-and-version-drift` | godot-4-version-drift-and-headless-test-gate | 0.50 | 1.00 | 2 per arm, Codex, gpt-6.2-sol / gpt-6.2-sol, 3 votes, 20261214; skill fired 2/2 |
| `unity6-dots-burst-and-urp-rendergraph` | unity-6-dots-burst-and-urp-pass-audit | 0.00 | 0.50 | 2 per arm, Codex, gpt-6.2-sol / gpt-6.2-sol, 3 votes, 20261214; skill fired 2/2 (held: run 2 omitted native memory leak consequence after 2 retries) |
| `bevy-query-conflict-and-wgpu-alignment` | bevy-ecs-schedule-and-wgpu-safety-check | 0.00 | 1.00 | 2 per arm, Codex, gpt-6.2-sol / gpt-6.2-sol, 3 votes, 20261214; skill fired 2/2 |
| `roblox-remote-exploit-and-parallel-desync` | roblox-luau-client-server-and-parallel-audit | 0.00 | 1.00 | 2 per arm, Codex, gpt-6.2-sol / gpt-6.2-sol, 3 votes, 20261214; skill fired 2/2 |

Re-evaluated 20261214 (Wave 7 recovery) on `codex-cli 0.177.4` (`gpt-6.3-astra` subject and judge, 3 votes):

| Case | Skill | Without | With | Runs per arm |
| --- | --- | --- | --- | --- |
| `unity6-dots-burst-and-urp-rendergraph` | unity-6-dots-burst-and-urp-pass-audit | 0.00 | 1.00 | 2 per arm, Codex, gpt-6.3-astra / gpt-6.3-astra, 3 votes, 20261214; skill fired 2/2 |

## License

MIT
