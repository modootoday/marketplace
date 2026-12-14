---
summary: "Unity 6のDOTS/Entities(ISystem、IJobChunk、RefRW/RefRO、NativeArray/Allocator.TempJobの解放)における純粋Burst互換性(LINQやマネージド確保の禁止)、ジョブ競合、URP Render Graph(RecordRenderGraph対非推奨Execute)のAPI整合性を監査します。"
use-when: "Unity 6のECS/Burstジョブでのメモリリークやマネージドコード混入、カスタムScriptableRenderPassのRender Graph移行を監査するときに使います。"
not-for: "ゲーム仕様の作成や、Unity Editor/Burstコンパイルを実行せずに合格扱いする用途には向きません。"
sample-prompts:
  - "Unity 6のISystemで[BurstCompile]内にLINQと未解放のAllocator.TempJob NativeArrayがあり、URPパスが非推奨のExecuteを使っています。監査して"
  - "DOTSのJobHandle連結とURP RecordRenderGraphへの移行手順を表で整理して"
---

# Unity 6 DOTS, Burst, and URP Render Graph Audit (JA catalog metadata)
