---
summary: "로그, 계측 데이터, JSON 문서를 실제 샘플 기반으로 분석해 필드별 타입 변환·결측·배열 처리 규칙을 정하고, 행 수와 단위를 검증한 정형 테이블과 차트 데이터를 만듭니다."
use-when: "비정형 로그나 JSON을 컬럼으로 파싱하거나 추출용 SQL·파서를 작성하고, 원시 텍스트에서 측정값을 시각화할 때 사용하세요."
not-for: "두 SQL 쿼리의 결과가 동일한지 입증하는 작업(sql-migration-equivalence-check)에는 맞지 않습니다."
sample-prompts:
  - "타입과 단위가 뒤섞인 장비 JSON 로그에서 필드 매핑표와 예외 처리 규칙을 세워 분석용 테이블과 그래프 데이터를 뽑아 주세요."
  - "텍스트 로그 파일에서 지연 시간과 오류 코드를 추출하는 SQL을 작성하고, 원시 로그와 행 수 및 샘플 값이 맞는지 검증해 주세요."
---

# Semi Structured Field Extraction (KO catalog metadata)
