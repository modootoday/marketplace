---
summary: "루트 및 패키지 AGENTS.md·CLAUDE.md, 규칙, 스킬 메타데이터의 실제 토큰 수를 API로 측정해 분포와 바이트 대비 환산치를 산출합니다."
use-when: "에이전트 지시 파일의 컨텍스트 비용을 파악하거나 AGENTS.md·규칙 파일의 크기 상한을 정할 때 사용하세요."
not-for: "단일 프롬프트의 토큰 수를 세거나 대화 한 건의 API 비용을 추정하는 데는 맞지 않습니다."
sample-prompts:
  - "모노레포 안의 모든 AGENTS.md와 규칙 파일이 컨텍스트 토큰을 얼마나 차지하는지 측정해 줘"
  - "현재 바이트 기준인 4 KB, 12 KB 예산을 토큰 수 상한으로 환산하면 얼마인지 분포를 뽑아 줘"
---

# Instruction Token Audit (KO catalog metadata)
