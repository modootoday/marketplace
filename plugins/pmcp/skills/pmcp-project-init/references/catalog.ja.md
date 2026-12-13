---
summary: "すべてのコーディングエージェントが同じ指示・スキル・ルール・MCPサーバーを参照できるよう、AGENTS.mdとリンク、.agents/、pmcp.tomlを整え、pmcp project・doctorと信頼設定を行います。"
use-when: "pmcp方式で新規リポジトリを始めるとき、エージェント設定がまだないリポジトリへ導入するとき、pmcp.tomlを作成するときに使います。"
not-for: "既存の散在したエージェントファイルの統合移行や、スキルサーバーのホスティングには向きません。"
sample-prompts:
  - "この新規リポジトリにpmcp.tomlと.agents/構成を作り、各エージェントCLIが同じ設定を読めるようにしてください。"
  - "AGENTS.mdへのCLAUDE.md・GEMINI.mdリンク設定とpmcp doctorのチェックまで一通り初期化したいです。"
---

# Pmcp Project Init (JA catalog metadata)
