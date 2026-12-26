---
summary: "새 저장소나 Phase 0 설계 단계에서 src/ 코드를 작성하기 전에 Gate 0 거버넌스(GOVERNANCE.md, CONVENTIONS.md, SOT_INDEX.md, ADR-001~004), 이식 가능한 Git/CI/SemVer 규칙, 모듈형 코어와 얇은 래퍼 아키텍처를 먼저 정립합니다."
use-when: "새 프로젝트를 스펙 우선(spec-first)으로 부트스트랩하거나 Gate 0 거버넌스 문서, pre-1.0(v0.x/RC) 호환성 정책, CI 규칙 감사, 저장소 경계 설계를 결정할 때 사용하세요."
not-for: "기존 코드베이스의 단순 버그 수정, 개별 ADR/계획 문서 하나만 수정하는 작업, 또는 Gate 0 승인 이후 실제 프로덕션 src/ 코드 구현에는 맞지 않습니다."
sample-prompts:
  - "Rust 코어와 Lua 스크립팅, TypeScript CLI 래퍼로 새 프로젝트를 시작하려고 해. src/ 코드는 건드리지 말고 Gate 0 문서와 아키텍처 기준선을 먼저 잡아 줘."
  - "v0.3.0-rc.1 단계에서 CLI 계약에 파괴적 변경이 필요한데 레거시 플래그 심(shim)을 남겨야 할지, 그리고 조직 .github 템플릿 없이 CI 러너 라벨을 바로 정해도 될지 판단해 줘."
  - "새 모노레포에 비공개 스펙 루트(.spec/), 규칙 단일 출처 원칙, 의존성 보안 기준과 SemVer 릴리스 정책을 도입하는 부트스트랩 패키지를 설계해 줘."
---

# Spec-First Project Bootstrap (KO catalog metadata)
