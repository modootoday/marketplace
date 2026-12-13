---
summary: "명시된 스키마의 필드명·타입·지오메트리 열과 NULL 처리를 반영해 QGIS·ArcGIS 라벨 표현식이나 PostGIS 공간 뷰를 작성하고 샘플 3행으로 검증합니다."
use-when: "헥타르 단위 면적 결합 라벨, 조건부 라벨, 공간 관계나 최대 중첩 기준 조인 뷰 작성을 요청할 때 사용합니다."
not-for: "지도 심볼·스타일 디자인, 데이터베이스 전체 성능 튜닝, 래스터 대수 연산에는 맞지 않습니다."
sample-prompts:
  - "지적 필지 레이어 스키마 기준으로 NULL을 안전하게 처리해 필지명과 헥타르 면적을 두 줄로 띄우는 QGIS 라벨 식을 짜 주세요."
  - "행정동 폴리곤과 토지이용 레이어를 최대 중첩 면적 기준으로 1:1 결합하는 PostGIS 뷰를 SRID와 인덱스 사용까지 포함해 작성해 주세요."
---

# Gis Expression And View Authoring (KO catalog metadata)
