---
summary: "出力を変えずに肥大なウェアハウスやdbtモデルをstagingとintermediateへ分割し、コンパイル済みSQLとリネージから依存関係やschema.ymlの説明を最新化します。"
use-when: "長いSQLモデルを段階的に分割したいとき、既存モデルの上流・下流依存を把握したいとき、変更後のschema.ymlを更新したいときに使います。"
not-for: "書き換えたクエリの大規模な等価性証明（sql-migration-equivalence-check）や、ゼロからの新規設計には向きません。"
sample-prompts:
  - "長大なdbtモデルを結果を変えずにstaging層とintermediate層へリファクタリングし、schema.ymlの列説明も揃えてください。"
  - "引き継いだdbtモデルのコンパイル済みSQLから上流・下流のデータ系統を整理し、実際の出力列に合わせてドキュメントを更新してください。"
---

# Dbt Model Refactor And Docs (JA catalog metadata)
