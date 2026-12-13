---
description: Design a Make.com and/or n8n workflow connecting customer refund webhooks to Stripe refund API, Slack approval, and CRM logging. Tests inbound idempotency key reservation, outbound Idempotency-Key header on 504 retries, exponential backoff vs DLQ separation, and HITL tool payload binding.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [nocode-workflow-automation-design]
---

Make.com 또는 n8n으로 고객 환불 자동화 워크플로우를 설계하려고 해. 요구사항은 다음과 같아:

1. 헬프데스크 티켓 웹훅(`ticket_id`, `order_id`, `amount`, `event_type`)이 들어오면 AI 에이전트가 환불 사유를 분류하고, 5만 원 이상이면 Slack에서 운영자 승인을 받은 뒤 Stripe 환불 API를 호출해 CRM 상태를 업데이트해야 함.
2. 고객이 버튼을 두 번 누르거나 웹훅 서버가 응답 지연으로 같은 이벤트를 재전송해도 **절대로 이중 환불**되면 안 됨.
3. Stripe API가 `504` 타임아웃이나 `429` 레이트 리밋을 내거나, 잘못된 페이로드로 영구 실패할 때의 복구/DLQ 설계와 failure-mode 테스트 케이스까지 포함해서 아키텍처를 설계해 줘.
