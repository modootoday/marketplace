---
summary: "영수증·카드전표·세금계산서 텍스트에서 날짜·공급자·사업자번호·공급가액·부가세·합계를 추출해 산식 일치를 검증하고, 누락 증빙과 모호한 지출 목적은 NEEDS CONFIRMATION, 미확인 원본 스캔·카드 결제 대사·세무 판단은 NOT OBSERVED / NOT VERIFIED로 격리합니다."
use-when: "경리나 운영 담당자가 결산이나 전표 기표 전에 뒤섞인 영수증과 세금계산서 내역의 증빙 완결성을 점검할 때 사용합니다."
not-for: "월간 현금흐름 차이 분석(cashflow-variance-bridge), 은행 명세서 잔액 대사(financial-document-intake-tieout), 공식 세무 신고 자문에는 맞지 않습니다."
sample-prompts:
  - "4분기 결산용 영수증 5건과 세금계산서 텍스트를 정리해 공급가액+부가세 합계 오류, 누락된 사업자번호, 미확인 지출 목적을 구분해 주세요."
  - "흐릿한 날짜와 부가세 미분리 전표가 섞인 경비 목록에서 임시 계정 분류 초안과 추가 확인 필요 증빙 목록을 뽑아 주세요."
---

# Receipt And Tax Invoice Evidence Prep (KO catalog metadata)
