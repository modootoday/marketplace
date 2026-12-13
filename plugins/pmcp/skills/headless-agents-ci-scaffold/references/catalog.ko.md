---
summary: "Claude Code, Gemini CLI, Codex 등 에이전트 CLI를 헤드리스 CI에서 프로젝트 MCP 서버와 연동 실행하고, 실제 동작하는 권한 설정과 도구 호출 검증 및 pmcp 게이트를 구성합니다."
use-when: "CI에 에이전트 CLI를 연동하거나, 헤드리스 실행에서 MCP 도구 호출을 건너뛰거나, 권한 플래그가 먹히지 않을 때 사용하세요."
not-for: "대화형 터미널 세션 설정이나 MCP 서버 자체를 개발하는 작업에는 맞지 않습니다."
sample-prompts:
  - "GitHub Actions에서 Gemini CLI와 Claude Code가 헤드리스로 MCP 도구를 실제로 호출했는지 검증하는 CI 잡을 짜 주세요."
  - "헤드리스 실행 시 권한 플래그를 줬는데도 MCP 도구 호출을 건너뛰는 문제를 고쳐 주세요."
---

# Headless Agents Ci Scaffold (KO catalog metadata)
