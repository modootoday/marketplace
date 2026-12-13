---
summary: "여러 폴리곤 레이어의 유효성 오류를 유형별로 집계한 뒤 CRS·스키마 매핑, 지정 기법 복구, 면적·틈·중첩 비교 및 수정 ID 로그까지 병합 계획을 세웁니다."
use-when: "폴리곤 오류가 있거나 지역별로 다른 CRS·필드명을 통일해 하나의 GeoPackage로 병합해야 할 때 사용합니다."
not-for: "래스터 데이터 처리(raster-nodata-and-scaling 참고), 법적 경계 판단, 유효성 보고서 없이 병합 코드를 바로 작성하는 데는 맞지 않습니다."
sample-prompts:
  - "시도별로 CRS와 컬럼명이 다른 건물 폴리곤 5개 레이어를 검사해 오류 복구 후 하나의 GeoPackage로 합치는 절차를 짜 주세요."
  - "유효성 검사에서 자기교차가 많이 나온 토지 폴리곤을 복구할 때 전후 피처 수·면적 비교와 변경 ID 로그 기준을 설계해 주세요."
---

# Gis Geometry Repair And Validate (KO catalog metadata)
