---
name: unity-6-dots-burst-and-urp-pass-audit
description: Audit Unity 6 DOTS/Entities systems (ISystem, IJobChunk, RefRW/RefRO, EntityQuery, NativeArray/Allocator.TempJob disposal) for strict Burst compatibility, job dependency and race safety, and URP Render Graph API fidelity (RecordRenderGraph vs deprecated ScriptableRenderPass.Execute). Use when reviewing Unity 6 ECS/Burst jobs or URP custom render passes. Not for authoring gameplay design docs or approving uncompiled Unity Editor/Burst checks.
metadata:
  tier: open
  level: L3
  domain: game-engineering
  install: optional
  keywords: [unity-6, dots, entities, burst, isystem, ijobchunk, nativearray, urp, render-graph, scriptablerenderpass]
  output-license: the user's own Unity scripts and render passes; the skill adds no third-party content
  verified-runtimes: [codex-cli]
---

# Unity 6 DOTS, Burst, and URP Render Graph audit

Unity 6 DOTS systems and URP custom render passes fail silently or crash at runtime when managed allocations enter `[BurstCompile]` contexts, temporary `NativeArray` allocations leak, job dependencies race, or legacy `ScriptableRenderPass.Execute` passes break under URP Render Graph. Audit every job and render pass against Unity 6 API contracts and mark uncompiled Unity/Burst checks `NOT VERIFIED`.

## Steps

1. **Audit DOTS system and Burst compatibility.**
   - Inspect `ISystem` (`OnCreate`, `OnUpdate`, `OnDestroy`), `IJobEntity`, and `IJobChunk` methods marked `[BurstCompile]`.
   - Ban all managed references and allocations inside `[BurstCompile]` and **explicitly flag any `System.Linq` (`.ToList()`, `.Where()`), `class` / `MonoBehaviour` access, `string` formatting, `List<T>`, boxing, or `try`/`catch` block as a `[BurstCompile]` compilation failure** (do not treat LINQ inside a `[BurstCompile]` method merely as runtime GC churn—Burst compilation itself rejects managed allocations). Require unmanaged structs, `NativeArray<T>` / `NativeList<T>`, `FixedString*`, and `SystemAPI.Query<RefRW<T>, RefRO<U>>()` or `ComponentTypeHandle<T>`.
2. **Verify native container lifetimes and `Allocator.TempJob` disposal.**
   - Check every `NativeArray` / `NativeList` / `NativeHashMap` allocation.
   - **Explicitly flag any `Allocator.TempJob` `NativeArray` / `NativeList` / `NativeHashMap` allocation lacking `.Dispose()` or `.Dispose(state.Dependency)` as a native memory leak** (alongside the 4-frame lifetime limit and allocator corruption); `Allocator.TempJob` MUST always be disposed explicitly before leaving scope or completing within 4 frames via `.Dispose(JobHandle)`.
   - `Allocator.Temp` is single-frame/main-thread-local and cannot outlive the call or be passed into scheduled jobs.
3. **Check ECS job dependencies and race hazards.**
   - Verify `state.Dependency` chaining: every `Schedule` / `ScheduleParallel` call must consume `state.Dependency` and assign the returned `JobHandle` back to `state.Dependency`.
   - Flag `[NativeDisableParallelForRestriction]` or `[NativeDisableContainerSafetyRestriction]` overrides unless provably disjoint by index/chunk, and catch conflicting `RefRW<T>` vs `RefRO<T>` access across unchained jobs.
   - Audit `EntityQuery` caching (`SystemState.GetEntityQuery` in `OnCreate` rather than per-frame allocation) and `EntityCommandBuffer` playback ordering (`BeginSimulationEntityCommandBufferSystem` / `EndSimulationEntityCommandBufferSystem` + `AddJobHandleForProducer`).
4. **Audit Unity 6 URP Render Graph fidelity.**
   - Unity 6 URP defaults to Render Graph (`RenderGraph` compatibility mode is deprecated and scheduled for removal).
   - **Explicitly flag `ScriptableRenderPass.Execute(ScriptableRenderContext context, ref RenderingData renderingData)` itself as deprecated in Unity 6 URP** (alongside `ConfigureTarget` / direct `RTHandle` blits) when a pass lacks `RecordRenderGraph(RenderGraph renderGraph, ContextContainer frameData)`.
   - Require `RecordRenderGraph` with `UniversalResourceData`, `UniversalCameraData`, `renderGraph.AddRasterRenderPass<PassData>(...)` (or `AddComputePass` / `AddUnsafePass`), explicit `builder.UseTexture(...)` / `builder.SetRenderAttachment(...)` declarations, and `AllowPassCulling(false)` only when side effects justify it.
5. **Enforce verification boundaries.**
   - Burst compilation (`Burst Inspector` / AOT player build), Unity Editor PlayMode / EditMode tests, and URP Frame Debugger / RenderGraphViewer validation cannot be inferred from reading C# source.
   - Mark unexecuted Unity Editor, Burst AOT compilation, and PlayMode tests as `NOT VERIFIED` and provide the exact Unity CLI batchmode / Test Runner verification steps.

## Output

Provide:
1. A structured audit table with columns: `Check`, `Observed`, `Unity 6 Contract`, `Status` (`PASS` / `FAIL` / `NOT VERIFIED`), and `Required Fix`.
2. Prioritized code fixes covering Burst-safe unmanaged iteration (removing `LINQ` / managed allocations), `NativeArray` `.Dispose(JobHandle)` / `Dispose()`, `JobHandle` chaining, and `RecordRenderGraph` migration.
3. Exact Unity CLI / Test Runner commands (`-batchmode -runTests`) and an explicit `NOT VERIFIED` boundary until Burst compilation and Render Graph execution pass in Unity 6.
