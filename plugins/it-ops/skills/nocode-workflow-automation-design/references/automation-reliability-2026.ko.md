# 노코드·AI/MCP 워크플로우 자동화 신뢰성 설계 (한국어 참고)

이 문서는 `nocode-workflow-automation-design` 스킬의 한국어 보조 가이드입니다. Make.com, n8n, Zapier 및 MCP/AI 에이전트 자동화를 실무 프로덕션 수준으로 설계할 때 참조합니다.

## 1. 5계층 방어 아키텍처

단순 `트리거 -> 액션` 흐름만 연결하면 웹훅 타임아웃 재전송이나 API 응답 유실 시 **중복 결제·중복 발송·조용한 데이터 유실**이 발생합니다. 아래 5계층을 기본 골격으로 삼습니다.

1. **웹훅 수신 & 도메인 멱등성 키(Idempotency Key)**:
   - 실행 시각이나 랜덤 UUID가 아니라 페이로드의 고정 속성(`refund:{ticket_id}:{event_type}` 등)으로 멱등성 키를 생성합니다.
   - 10~15초 타임아웃 재시도를 막기 위해 `200 OK`를 신속히 반환하거나 비동기 큐로 넘깁니다.
   - 실제 변경 작업 전 DB `UNIQUE` 제약(`ON CONFLICT DO NOTHING`)·Redis·Data Store로 선점(`reserved`) 검사를 수행해 중복 이벤트를 즉시 차단합니다.
2. **외부 API 재시도와 `Idempotency-Key` 결합**:
   - `502`/`504` 응답 유실 시 단순 자동 재시도는 **서버 쪽 이중 실행**을 유발합니다.
   - 지수 백오프(Exponential Backoff, 예: 2s -> 10s -> 30s) 및 `Retry-After` 헤더 준수와 함께, 외부 API 호출 헤더에 클라이언트 생성 `Idempotency-Key`를 반드시 함께 전달합니다.
3. **일시 오류 vs 영구 오류 분리 및 DLQ(Dead-Letter Queue)**:
   - 스키마 오류, 인증 만료, 재시도 한도 초과 등 영구 실패는 **오류 전용 워크플로우(Catch/Error Trigger/Break)**로 격리합니다.
   - DLQ 테이블(Postgres/Data Store/시트)에 **원본 페이로드, 멱등성 키, 오류 코드, 시도 횟수, `trace_id`**를 보존하고 운영자 알림 후 안전하게 재처리(replay)할 수 있게 합니다.
4. **AI 에이전트 & MCP 도구 승인 바인딩**:
   - 사람 승인(HITL)이 필요한 변이 도구 호출은 승인 토큰을 **정확한 도구명 + 인자 페이로드 해시**에 묶어, 재실행 시 에이전트가 바꾼 인자로 무단 실행되지 않게 차단합니다.
5. **플랫폼별 구현 차이**:
   - **n8n**: Postgres/Redis 원자적 멱등성 체크 + 노드 `On Error` 백오프 + `Error Trigger` DLQ + 네이티브 MCP/에이전트 노드.
   - **Make.com**: Make Data Store(또는 외부 DB) 중복 키 확인 + 모듈 Error Handler(`Break`/`Commit`/`Resume`)로 DLQ Data Store 적재.
   - **Zapier**: 단순 SaaS 연결에 강점이 있으나 상태 기반 재시도 백오프·복잡한 MCP 루프는 Storage/외부 DB 보조 또는 Make/n8n 이관을 검토합니다.
