---
summary: "원본 이름·범주 목록과 싱글톤·예외 정책을 기준으로 정렬된 FASTQ 메이트 ID와 보존 가능 리드 수가 일치하는지 대조 검증합니다."
use-when: "페어드 FASTQ 내보내기의 리드 수는 같은데 짝이 틀어지거나, 싱글톤이 사라지고 BAM→FASTQ 복원이 의심될 때 사용하세요."
not-for: "서열 정렬, 생물학적 해석, 존재하지 않는 메이트나 클리핑된 염기 서열을 복원하는 작업에는 맞지 않습니다."
sample-prompts:
  - "BAM에서 복구한 R1/R2 FASTQ의 총 리드 수는 같은데 메이트 순서가 뒤섞였는지 싱글톤 정책 포함해 대조해 줘"
  - "FASTQ 필터링 후 orphan 리드가 어디로 빠졌는지 원본 이름 목록과 보존 리드 수로 검증해 줘"
---

# Fastq Mate Singleton Conservation Check (KO catalog metadata)
