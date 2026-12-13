---
summary: "다른 세션이 `[claude-in-chrome-remote` 형식으로 보낸 브라우저 작업 요청이나 핸드오프를 수신해 현재 세션의 브라우저로 실행하거나 실행 불가 응답을 보냅니다."
use-when: "다른 세션에서 `[claude-in-chrome-remote`와 버전(예: v1, v9)으로 시작하는 메시지가 전달되었을 때 사용합니다."
not-for: "원격 프로토콜 메시지 없이 직접 브라우저를 제어하거나 새 릴레이 요청을 작성하는 용도에는 맞지 않습니다."
sample-prompts:
  - "`[claude-in-chrome-remote v1] REQ`로 시작하는 브라우저 작업 요청을 현재 연결된 Chrome에서 실행하고 응답해 주세요."
  - "다른 세션에서 넘어온 `[claude-in-chrome-remote v2]` 핸드오프 메시지를 처리해 결과 포맷으로 회신해 주세요."
---

# Claude In Chrome Remote Executor (KO catalog metadata)
