---
summary: "Unity 6 DOTS/Entities(ISystem, IJobChunk, RefRW/RefRO, NativeArray/Allocator.TempJob 해제)의 순수 Burst 호환성(LINQ·관리 할당 금지), 잡 의존성 경합, URP Render Graph(RecordRenderGraph vs 구식 Execute) API 정합성을 감사합니다."
use-when: "Unity 6 ECS/Burst 잡 코드의 메모리 누수·관리 코드 혼입이나 커스텀 ScriptableRenderPass의 Render Graph 마이그레이션을 검수할 때 사용하세요."
not-for: "게임 기획서 작성, 셰이더 아트 제작, Unity 에디터/Burst 컴파일을 실행하지 않고 통과 처리하는 용도에는 맞지 않습니다."
sample-prompts:
  - "Unity 6 ISystem에서 [BurstCompile] 안에 LINQ와 미해제 Allocator.TempJob NativeArray가 있고, URP 패스가 구식 Execute를 씁니다. 감사해 줘"
  - "DOTS IJobChunk 의존성 체인과 URP RecordRenderGraph 전환 포인트를 표로 정리해 줘"
---

# Unity 6 DOTS, Burst, and URP Render Graph Audit (KO catalog metadata)
