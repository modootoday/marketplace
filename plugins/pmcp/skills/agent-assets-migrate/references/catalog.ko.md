---
summary: "저장소에 흩어진 CLAUDE.md, .cursorrules, 스킬·에이전트 폴더 등을 한 줄의 유실 없이 단일 AGENTS.md, .agents/, pmcp.toml로 통합하고 pmcp project --check까지 완료합니다."
use-when: "여러 도구에 나뉜 에이전트 지침을 하나로 모으거나, 기존 에이전트 파일이 있는 저장소에 pmcp를 도입하거나, 파일 간 내용이 어긋났을 때 사용하세요."
not-for: "에이전트 파일이 없는 빈 저장소 초기화나 비대해진 AGENTS.md 용량 줄이기 작업에는 맞지 않습니다."
sample-prompts:
  - ".cursorrules와 .claude/skills, CLAUDE.md에 흩어진 지침을 유실 없이 AGENTS.md와 .agents/로 통합해 주세요."
  - "기존 에이전트 설정이 도구마다 달라졌는데 과거 기록 인용은 유지한 채 pmcp 구조로 마이그레이션해 주세요."
---

# Agent Assets Migrate (KO catalog metadata)
