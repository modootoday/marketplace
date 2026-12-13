---
summary: "기존 생물정보학 파이프라인을 공식 패키지·워크플로 엔진·GPU 병렬화로 리팩터링할 때 기준선 고정, 단계 매핑, 허용 오차 비교로 결과 동등성을 검증합니다."
use-when: "이미 결과를 낸 분석 파이프라인을 리팩터링·이식하기 위한 마이그레이션 계획이나 동등성 승인 점검이 필요할 때 사용하세요."
not-for: "새 분석 설계, 신규 데이터 통계 기법 선택, SQL 마이그레이션 작업에는 맞지 않습니다."
sample-prompts:
  - "셸 스크립트 기반 RNA-seq 파이프라인을 Nextflow로 옮기려는데 결과 동등성 검증 계획 세워 줘"
  - "수작업 정규화 코드를 공식 Bioconductor 패키지로 바꾼 뒤 수치 차이가 허용 오차 안인지 점검해 줘"
---

# Analysis Pipeline Refactor Parity (KO catalog metadata)
