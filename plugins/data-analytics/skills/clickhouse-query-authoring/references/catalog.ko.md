---
summary: "기본 키(ORDER BY)를 타고 시간대와 중복 제거 기준을 명시하며 타입 파라미터를 사용하는 ClickHouse SQL을 작성·리뷰하고 실행 계획을 확인합니다."
use-when: "ClickHouse 쿼리, 구체화 뷰(Materialized View), 테이블의 ORDER BY·파티션 키를 작성하거나 디버깅·검토할 때 사용합니다."
not-for: "PostgreSQL이나 MySQL 쿼리 성능 튜닝에는 맞지 않습니다."
sample-prompts:
  - "이벤트 테이블의 ORDER BY 키를 제대로 타도록 ClickHouse 집계 쿼리를 고치고 시간대·파라미터 바인딩을 정리해 주세요."
  - "ReplacingMergeTree 테이블 중복 제거를 고려해 작성한 이 ClickHouse 쿼리와 실행 계획을 리뷰해 주세요."
---

# Clickhouse Query Authoring (KO catalog metadata)
