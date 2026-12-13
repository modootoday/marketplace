---
summary: "승인된 추출·병합 규칙에 따라 XLIFF의 unit/source/target 역할과 권한 기반 인라인 코드 복원 상태를 점검합니다."
use-when: "번역이 source를 덮어쓰거나 필수 target이 사라질 때, 유효한 XML에서 네이티브 플레이스홀더가 유실될 때 사용하세요."
not-for: "문장 표현의 번역 품질 평가나 모든 코드 순서 변경·빈 target을 무조건 오류로 판정하는 작업에는 맞지 않습니다."
sample-prompts:
  - "XLIFF 병합 후 번역문이 source 노드를 덮어쓰는 문제가 있는데 추출·병합 계약을 점검해 주세요."
  - "로컬라이제이션 파이프라인에서 XLIFF 인라인 플레이스홀더가 깨지지 않고 복원되는지 확인해 주세요."
---

# Xliff Source Target Code Handoff Check (KO catalog metadata)
