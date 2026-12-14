---
summary: "장시간 무인 에이전트 루프(Persistent Mode, C++/Rust/3D 다중 파일 리팩토링 등)를 위해 주기적 체크포인트, 허위 성공 방지 불변식, 연속 회귀 시 롤백, 중단·에스컬레이션 계약을 설계합니다."
use-when: "24시간 자율 코딩 루프가 exit 0이나 빈 검색 결과를 통과로 오판하거나 회귀 커밋을 반복하지 않도록 체크포인트와 중단 가드레일을 설정할 때 사용하세요."
not-for: "단발성 3회 연속 실패 디버깅 전환(repeated-failure-debug-escalation)이나 중간 상태 브리핑(session-status-briefing)에는 맞지 않습니다."
sample-prompts:
  - "C++/Rust 3D 렌더러 리팩토링 자율 루프가 셰이더 경고에도 exit 0으로 통과 처리되고 스왑체인 리사이즈가 망가졌는데 체크포인트·롤백·중단 계약을 설계해 줘"
  - "무인 Persistent Mode 실행 전에 허위 성공 금지 규칙과 연속 2회 회귀 시 롤백 트리거, 시간·토큰 상한 종료 조건을 정의해 줘"
---

# Persistent Run Checkpoint And Stop Contract (KO catalog metadata)
