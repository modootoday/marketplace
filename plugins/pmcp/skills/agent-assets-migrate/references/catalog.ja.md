---
summary: "リポジトリに散在するCLAUDE.mdや.cursorrules、各ツール用スキル・エージェント設定を1行も失わず単一のAGENTS.md・.agents/・pmcp.tomlへ統合し、pmcp project --checkを通します。"
use-when: "複数ツールに分かれたエージェント指示を一本化したいとき、既存資産があるリポジトリへpmcpを導入するとき、設定が乖離したときに使います。"
not-for: "空の新規リポジトリ立ち上げや、肥大化したAGENTS.mdのダイエットには向きません。"
sample-prompts:
  - ".cursorrulesと.claude/配下、CLAUDE.mdの内容を欠落なくAGENTS.mdと.agents/へ移行してください。"
  - "各AIツールでズレが出た指示ファイルを統合し、pmcp project --checkが通る状態に整理したいです。"
---

# Agent Assets Migrate (JA catalog metadata)
