---
summary: "Make.com·n8n·Zapier와 MCP 에이전트 자동화에서 페이로드 기반 결정적 멱등키, 지수 백오프 재시도, Outbound Idempotency-Key 헤더, DLQ, 인자 해시 고정 HITL 승인까지 갖춘 장애 내성 블루프린트를 설계합니다."
use-when: "결제·환불 웹훅, 다중 앱 연동 시나리오, 운영자 승인이 포함된 AI/MCP 자동화 아키텍처를 설계할 때 사용하세요."
not-for: "기존 관리용 셸·파이썬 스크립트 익명화 패치 작업(anonymized-script-patch-back)에는 맞지 않습니다."
sample-prompts:
  - "Make.com 또는 n8n으로 고객 환불 웹훅을 받아 5만 원 이상은 Slack 승인 후 Stripe 환불 API를 부르는 이중 환불 방지·DLQ 아키텍처를 설계해줘."
  - "504 타임아웃 재시도 시 Outbound Idempotency-Key 헤더 유지 방식과 실패 테스트 매트릭스를 표로 정리해줘."
---

# Nocode Workflow Automation Design (KO catalog metadata)
