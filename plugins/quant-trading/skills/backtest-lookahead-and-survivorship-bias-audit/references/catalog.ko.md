---
summary: "pandas·polars·VectorBT·Zipline 퀀트 백테스트의 미래 데이터 룩어헤드 누수, 비시점(non-PIT) 재무 데이터 조인, 생존 편향, 무비용 체결 가정, 비퍼지(non-purged) K-폴드 분할을 감사합니다."
use-when: "백테스트 스크립트, 시그널 파이프라인, 팩터 연구 코드 또는 워크포워드 검증 설정의 편향과 누수를 점검할 때 사용하세요."
not-for: "실거래소 주문 멱등성·킬스위치 게이트 설계나 개인 매매일지 수익률 산술 검수에는 맞지 않습니다."
sample-prompts:
  - "종가 전체 평균/표준편차로 z-score를 구하고 period_end 기준 merge_asof, 당일 종가 체결, 현재 S&P500 종목 리스트와 수수료 0 bps를 쓰는 백테스트를 감사해 줘"
  - "polars join_asof 기반 팩터 백테스트에서 filing_date 지연 누락과 생존 편향 위험을 점검해 줘"
---

# Quantitative Backtest Lookahead and Survivorship Bias Audit (KO catalog metadata)
