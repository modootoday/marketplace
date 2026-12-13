---
summary: "Claude Code 세션 간 브라우저 작업 실행 경로를 결정하고, 고정 메시지 형식으로 요청을 보내거나 `[claude-in-chrome-remote v1] RES` 응답을 해석합니다."
use-when: "현재 세션에 연결된 브라우저가 없어 다른 세션으로 작업을 넘겨야 하거나 원격 브라우저 응답 메시지가 도착했을 때 사용합니다."
not-for: "브라우저가 전혀 필요 없는 일반 코드 작업이나 연결 진단만 단독으로 확인하는 용도에는 맞지 않습니다."
sample-prompts:
  - "이 세션에는 Chrome이 연결되어 있지 않은데, 브라우저가 열린 다른 세션으로 페이지 확인 요청을 보내 주세요."
  - "방금 도착한 `[claude-in-chrome-remote v1] RES` 응답 메시지를 해석해서 다음 작업을 이어가 주세요."
---

# Claude In Chrome Remote Relay (KO catalog metadata)
