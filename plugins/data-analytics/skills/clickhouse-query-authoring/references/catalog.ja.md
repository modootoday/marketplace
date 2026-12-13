---
summary: "主キー（ORDER BY）を活用し、タイムゾーンと重複排除の前提を明示して型付きパラメータを使うClickHouse SQLを作成・レビューし、実行計画を確認します。"
use-when: "ClickHouseのクエリやマテリアライズドビュー、テーブルのORDER BY・パーティションキーを設計・デバッグ・レビューするときに使います。"
not-for: "PostgreSQLやMySQLのクエリチューニングには向きません。"
sample-prompts:
  - "このClickHouse集計クエリが主キーを効かせてスキャンできているか、EXPLAINとタイムゾーン設定を含めてレビューしてください。"
  - "ReplacingMergeTreeの重複排除を踏まえ、値を直書きせず型付きパラメータを使ったClickHouse SQLに書き換えてください。"
---

# Clickhouse Query Authoring (JA catalog metadata)
