---
summary: "차등 발현·GTF/GFF 파서·논문 그림 스크립트의 입력 규약과 좌표·버전 접미사 함정, 필터 수를 점검하고 수기 계산 가능한 테스트 픽스처를 제시합니다."
use-when: "차등 발현 분석, GTF/GFF 주석 파싱, 논문용 그림 스크립트를 작성하거나 작성된 코드가 맞는지 리뷰할 때 사용하세요."
not-for: "완성된 파이프라인의 동등성 리팩터링, 신규 데이터 통계법 선택, 생물학적 결과 해석에는 맞지 않습니다."
sample-prompts:
  - "이 GTF 파서가 1-based inclusive 좌표랑 Ensembl gene ID 버전 접미사를 제대로 처리하는지 리뷰해 줘"
  - "차등 발현 스크립트 검증용으로 손으로 직접 계산해 볼 수 있는 작은 픽스처와 기대 수치를 만들어 줘"
---

# Bio Analysis Script Pitfalls (KO catalog metadata)
