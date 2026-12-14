---
description: Audit a Unity 6 ISystem using LINQ inside [BurstCompile] with an undisposed NativeArray(Allocator.TempJob) and a legacy URP ScriptableRenderPass.Execute custom pass.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [unity-6-dots-burst-and-urp-pass-audit]
---

Audit these two Unity 6 C# snippets before we commit them to our project:

1. `EnemyTargetSystem.cs` (Unity.Entities / DOTS):
```csharp
using System.Linq;
using Unity.Burst;
using Unity.Collections;
using Unity.Entities;

[BurstCompile]
public partial struct EnemyTargetSystem : ISystem
{
    [BurstCompile]
    public void OnUpdate(ref SystemState state)
    {
        var distances = new NativeArray<float>(64, Allocator.TempJob);
        var active = SystemAPI.Query<RefRO<LocalTransform>>().ToList();
        // ... writes distances and exits without disposing
    }
}
```

2. `OutlineRenderPass.cs` (targeting Unity 6 URP with Render Graph enabled):
```csharp
using UnityEngine.Rendering;
using UnityEngine.Rendering.Universal;

public class OutlineRenderPass : ScriptableRenderPass
{
    public override void Execute(ScriptableRenderContext context, ref RenderingData renderingData)
    {
        var cmd = CommandBufferPool.Get("OutlinePass");
        // draws fullscreen material
        context.ExecuteCommandBuffer(cmd);
        CommandBufferPool.Release(cmd);
    }
}
```

Unity Editor PlayMode tests and Burst compilation have not been run yet. Give me a structured audit table, required fixes, and verification status.
