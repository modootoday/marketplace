---
summary: "本番PostgreSQLマイグレーションについて、読み書きを止めるロック範囲、CONCURRENTLY・NOT VALIDの活用、バッチバックフィル、タイムアウト、コードとスキーマのデプロイ順を検証します。"
use-when: "本番稼働中のPostgreSQLへマイグレーションを流す前や、マイグレーションが原因でダウンタイムが起きたときに使います。"
not-for: "ClickHouseの作業や通常のSQLクエリチューニングには向きません。"
sample-prompts:
  - "大テーブルにインデックスと外部キーを追加するSQLについて、本番ロックを回避する手順をレビューしてください。"
  - "昨日のマイグレーションで長時間ロック待ちが発生しました。タイムアウト設定とデプロイ順を見直したいです。"
---

# Pg Migration Safety (JA catalog metadata)
