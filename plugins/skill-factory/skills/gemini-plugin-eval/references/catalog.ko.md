---
summary: "Gemini CLI에서 플러그인 적용 전후를 나란히 실행해 스킬 활성화 여부와 답변 품질을 채점하고, JSON 결과와 HTML 리포트를 생성합니다."
use-when: "Gemini CLI용 플러그인의 회귀 여부를 검증하거나 릴리스 전 품질을 점검할 때 사용하세요."
not-for: "다른 CLI 에이전트용 평가나 플러그인 기능을 새로 구현하는 작업에는 맞지 않습니다."
sample-prompts:
  - "Gemini CLI로 이 플러그인 유무에 따른 응답 차이를 채점해서 HTML 리포트로 뽑아줘."
  - "릴리스 전에 Gemini 플러그인 평가 스위트를 돌리고 JSON 결과 요약을 확인하고 싶어."
---

# Gemini Plugin Eval (KO catalog metadata)
