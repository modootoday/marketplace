---
summary: "거대한 데이터 웨어하우스나 dbt 모델의 출력을 바꾸지 않고 staging·intermediate 모델로 분리하며, 컴파일된 SQL과 계보로 상·하위 의존성과 schema.yml 문서를 정비합니다."
use-when: "긴 SQL 모델을 계층화해 리팩터링하거나, 모델의 상·하위 계보를 파악하고 변경 후 schema.yml 컬럼 설명을 맞출 때 사용하세요."
not-for: "변환된 쿼리의 대규모 동등성 입증(sql-migration-equivalence-check)이나 신규 웨어하우스 초기 설계에는 맞지 않습니다."
sample-prompts:
  - "500줄짜리 dbt 마트 모델을 결과값 변화 없이 staging과 intermediate 모델로 나누고 schema.yml까지 갱신해 주세요."
  - "새로 맡은 dbt 모델의 컴파일된 SQL을 기준으로 upstream과 downstream 계보를 정리하고 컬럼 설명을 최신화해 주세요."
---

# Dbt Model Refactor And Docs (KO catalog metadata)
