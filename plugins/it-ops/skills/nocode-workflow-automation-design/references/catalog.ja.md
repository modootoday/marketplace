---
summary: "Make.com・n8n・ZapierとMCP自動化向けに、決定論的冪等キー・指数バックオフ・DLQ・引数ハッシュ固定HITL承認を備えた耐障害設計書を作ります。"
use-when: "決済・返金Webhook連携、複数ツール統合、人的承認を含むAI/MCPエージェント自動化の設計時に使います。"
not-for: "既存管理スクリプトの匿名化パッチ適用（anonymized-script-patch-back）には向きません。"
sample-prompts:
  - "Make.comまたはn8nで返金Webhookを受け、一定額以上はSlack承認後にStripe返金APIを呼ぶ二重処理防止・DLQ設計を作ってください。"
  - "504タイムアウト再試行時のIdempotency-Key維持と障害テストマトリクスを設計してください。"
---

# Nocode Workflow Automation Design (JA catalog metadata)
