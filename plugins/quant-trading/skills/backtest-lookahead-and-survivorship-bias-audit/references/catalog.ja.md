---
summary: "pandas・polars・VectorBT・Ziplineを用いたクオンツバックテストの将来データ先読みリーク、非時点(non-PIT)財務データ結合、生存者バイアス、ゼロコスト約定前提、非パージK分割を監査します。"
use-when: "バックテストスクリプト、シグナルパイプライン、ファクター研究コード、ウォークフォワード検証設定のバイアスとリークを検査するときに使います。"
not-for: "実取引所の発注べき等性・キルスイッチ設計や個人トレード日誌の損益計算には向きません。"
sample-prompts:
  - "終値全体の平均と標準偏差でz-scoreを計算し、period_endでmerge_asof結合、同足終値約定、現行S&P500銘柄リストと手数料0 bpsを使うバックテストを監査して"
  - "polarsのjoin_asofを使ったファクター検証でfiling_date遅延欠落と生存者バイアスを確認して"
---

# Quantitative Backtest Lookahead and Survivorship Bias Audit (JA catalog metadata)
