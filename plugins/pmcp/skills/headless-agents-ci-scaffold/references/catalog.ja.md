---
summary: "Claude CodeやGemini CLI、Codex等のエージェントCLIをヘッドレスCIでプロジェクトのMCPサーバーに接続し、有効な権限設定とツール呼び出し検証、pmcpゲートを組みます。"
use-when: "エージェントCLIをCIに組み込むとき、ヘッドレス実行でMCPツール呼び出しがスキップされるとき、権限フラグが効かないときに使います。"
not-for: "対話型セッションの利用やMCPサーバー本体の実装には向きません。"
sample-prompts:
  - "CI上でClaude CodeとCodexをヘッドレス実行し、MCPツール呼び出しを終了コードではなく実呼び出しで検証したいです。"
  - "ヘッドレスCIでGemini CLIの権限フラグが効かずMCPツールが呼ばれないため、正しい設定へ直してください。"
---

# Headless Agents Ci Scaffold (JA catalog metadata)
