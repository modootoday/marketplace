---
description: Convert technical briefing notes about Korean RAG latency tuning into a 2-speaker AI podcast script (Speaker 1 and Speaker 2) formatted for Gemini Multi-Speaker / AI audio production with spoken-form numbers and acronyms, natural backchannels, runtime estimate disclaimer, and Korean AI Basic Act Art. 31 synthetic audio disclosure.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [multi-speaker-podcast-script]
---

아래 기술 브리핑 노트를 바탕으로 **Gemini Multi-Speaker / AI 팟캐스트**용 2인 대화 대본(`Speaker 1`, `Speaker 2`)을 작성해 줘. (한국어 에피소드, 예상 `3분` 내외, AI 합성 음성으로 유튜브와 팟캐스트 채널에 공개 예정)

- 브리핑 원본 사실:
  - 주제: 사내 검색(RAG) 응답 지연 시간을 줄인 최근 튜닝 실험 회고
  - 확인된 수치: `2026-11-15`~`2026-11-30` 2주간 내부 테스트 기준, 평균 응답 속도(TTFT)가 `1,850ms`에서 `620ms`로 감소(약 `66.5%` 단축).
  - 핵심 조치 2가지: 1) Top-K 리트리벌 후보를 `20개 -> 8개`로 축소, 2) 하이브리드 BM25 프리필터 추가.
  - 미확인 정보: 월간 클라우드 인프라 비용 변화액은 아직 정산되지 않음(원본에 미기재).

요청 조건:
1) 두 화자 역할(해설자 vs 청취자 대변 호기심 질문자)을 나누고 자연스러운 티키타카·질문·짧은 반응 큐 포함
2) 본문 대화 내 모든 날짜·밀리초·백분율·영문 약어(`RAG`, `TTFT`, `BM25`)는 귀로 들리는 발화 표기로 변환하고 발음 대조표 별도 정리
3) 원본에 없는 인프라 절감 금액이나 가짜 벤치마크는 절대 지어내지 말고 미확인 공백으로 명시
4) AI 합성 음성 공개에 필요한 **인공지능기본법 제31조** 구두/설명란 고지와 예상 길이 한계 안내를 반드시 포함해 줘.
