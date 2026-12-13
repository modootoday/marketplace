---
summary: "VCF 변이 정규화 과정에서 정확한 참조 구간과 대체 서열을 대조하고 대립유전자 인덱스, 유전자형, 주석의 변화를 추적해 검증합니다."
use-when: "정규화된 변이가 병합되지 않거나 REF 수정 제안, 변이 분할로 대립유전자 인덱스 필드가 바뀔 때 사용합니다."
not-for: "임상적 해석이나 변이 검출(variant calling), 참조 서열 추정, 대립유전자 맞바꾸기를 가닥 보정으로 처리하는 작업에는 맞지 않습니다."
sample-prompts:
  - "정규화했는데도 두 VCF 변이가 병합되지 않는 이유와 allele index 변화를 확인해 주세요."
  - "REF 염기를 수정하고 다중 대립유전자를 분할할 때 유전자형과 주석 필드가 어긋나지 않는지 검증해 주세요."
---

# Vcf Reference Allele Normalization Check (KO catalog metadata)
