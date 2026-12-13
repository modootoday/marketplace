---
summary: "別セッションから `[claude-in-chrome-remote` 形式で届いたブラウザ操作依頼や引き継ぎを受け取り、このセッションのブラウザで実行または不可応答を返します。"
use-when: "他セッションからのメッセージが `[claude-in-chrome-remote` とバージョン（v1やv9など）で始まるときに使います。"
not-for: "リモート連携メッセージを使わない通常のブラウザ操作や、新規に他セッションへ依頼を送る用途には向きません。"
sample-prompts:
  - "`[claude-in-chrome-remote v1] REQ` で始まる受信メッセージを確認し、接続中のブラウザで実行して返答してください。"
  - "他セッションから届いた `[claude-in-chrome-remote v2]` の引き継ぎ依頼を処理し、規定フォーマットで応答してください。"
---

# Claude In Chrome Remote Executor (JA catalog metadata)
