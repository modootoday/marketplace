---
summary: "프레임워크·런타임·ORM 마이그레이션 PR에서 공개 API 계약, JSON 직렬화(null 생략·Date·ID 타입·반올림), HTTP 상태·에러 포맷, 헤더 전파, 캐시·DB 이중 읽기 위험, 롤백 트리거 및 미실행 E2E 검증을 점검합니다."
use-when: "Express-to-Hono, Next.js, ORM 또는 SDK 마이그레이션에서 단위 목 테스트만 통과하고 실제 응답 직렬화나 롤백 안전성이 검증되지 않았을 때 사용하세요."
not-for: "신규 API 설계나 목 테스트만으로 마이그레이션 배포를 승인하는 용도에는 맞지 않습니다."
sample-prompts:
  - "Express에서 Hono로 옮긴 PR에서 null 필드가 빠지고 422 에러 구조와 X-Request-Id 헤더 검증이 누락됐습니다. 계약 동등성과 롤백 게이트를 감사해 줘"
  - "ORM 마이그레이션 전 직렬화 정합성, 캐시 이중 읽기 위험, 스테이징 미검증 항목을 정리해 줘"
---

# 프레임워크 마이그레이션 동등성 및 롤백 게이트 (KO catalog metadata)
