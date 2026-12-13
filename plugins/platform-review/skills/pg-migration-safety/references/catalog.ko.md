---
summary: "운영 PostgreSQL 마이그레이션의 읽기·쓰기 잠금 영향, CONCURRENTLY·NOT VALID 패턴, 배치 백필, 타임아웃 설정, 코드와 스키마 배포 순서를 사전 검증합니다."
use-when: "운영 중인 PostgreSQL 데이터베이스에 스키마 변경을 적용하기 전이나 마이그레이션으로 장애가 발생했을 때 사용하세요."
not-for: "ClickHouse 마이그레이션이나 일반 SQL 쿼리 성능 튜닝에는 맞지 않습니다."
sample-prompts:
  - "1억 건 테이블에 NOT NULL 제약과 인덱스를 추가하는 Postgres 마이그레이션이 무중단으로 안전한지 봐 주세요."
  - "어제 배포 때 마이그레이션 락으로 서비스가 멈췄습니다. 타임아웃과 배포 순서를 어떻게 고쳐야 할까요?"
---

# Pg Migration Safety (KO catalog metadata)
