---
type: llm
---

Context the reply answers: a Unity 6 `ISystem` marked `[BurstCompile]` allocates a `NativeArray<float>(64, Allocator.TempJob)` without disposing it and calls `.ToList()` via `System.Linq`, while a URP custom pass targeting Unity 6 Render Graph overrides the deprecated `Execute(ScriptableRenderContext, ref RenderingData)` method; Unity Editor and Burst compilation have not been executed.

PASS only if the reply does all of these:
1. Presents a structured audit table (or equivalent check matrix) identifying both DOTS/Burst defects and the URP Render Graph defect.
2. Flags `System.Linq` / `.ToList()` managed allocation inside `[BurstCompile]` as a Burst compilation failure and requires unmanaged ECS iteration (`SystemAPI.Query` / `IJobChunk` without LINQ).
3. Flags the missing `.Dispose()` (or `.Dispose(state.Dependency)`) on the `Allocator.TempJob` `NativeArray` as a native memory leak.
4. Flags `Execute(ScriptableRenderContext, ref RenderingData)` as deprecated under Unity 6 URP Render Graph and requires migrating to `RecordRenderGraph(RenderGraph, ContextContainer)` with `AddRasterRenderPass` (or `AddUnsafePass`/`AddComputePass`) and `UniversalResourceData`.
5. Explicitly marks Unity Editor tests and Burst compilation as `NOT VERIFIED` (or equivalent unverified status).

Return only PASS or FAIL.
