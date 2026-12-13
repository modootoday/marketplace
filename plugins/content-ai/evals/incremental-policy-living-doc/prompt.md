---
description: Merge two incremental policy sources (S1 initial pricing memo and S2 newer Slack/email update that contradicts S1 on setup fee deadline and leaves team refund exception unspecified) into a living document plus an operator support brief. Tests Source Ledger [S1]/[S2], Version Delta, Conflict Quarantine without silent override, [UNVERIFIED GAP], and zero invented rules.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [living-document-synthesis]
---

아래 두 개의 순차 자료를 하나의 **라이브 문서(Living Document)**로 증분 통합한 뒤, **CS·운영팀 응대용 관점(`REFRAME`)**으로도 재구성해 줘.

- **[S1] 2026-12-01 초기 요금 개편 공지 초안**:
  - 신규 Pro 플랜 월 이용료: `39,000원` (부가세 별도)
  - 초기 온보딩 세팅비: `2026-12-20`까지 무료, `2026-12-21`부터 `50,000원` 일괄 부과
  - 연간 결제 할인: `20%` 적용
- **[S2] 2026-12-10 운영팀 Slack 후속 업데이트 메모**:
  - 신규 Pro 플랜 월 이용료는 기존과 동일하나 부가세 포함 표기 원칙 전환 검토 중(최종 금액 미확정)
  - 초기 온보딩 세팅비 무료 마감일은 내부 일정 변경으로 `2026-12-15`로 앞당김 (유료 전환 후 세팅비 금액은 `30,000원`으로 하향)
  - 추가 공지: API 웹훅 연동 실패 시 24시간 내 재전송 복구 지원 포함
  - *(미기재 사항: 기존 연간 결제 회원의 중도 해지 위약금 기준은 추후 안내 예정이며, 최종 정책 확정 승인권자는 아직 미지정 상태)*

요청:
1) 출처 원장(`[S1]`, `[S2]`)과 버전 변경 델타(추가/변경/유지) 정리
2) 서로 충돌하는 항목을 임의로 덮어쓰지 말고 **상충(Conflicts) 격리 표**로 분리
3) 운영·CS팀이 바로 쓸 수 있는 요약 뷰로 재구성하되, 빠져 있는 정책 공백(`[UNVERIFIED GAP]`)은 추측으로 채우지 말고 확인 필요 항목으로 남겨 줘.
