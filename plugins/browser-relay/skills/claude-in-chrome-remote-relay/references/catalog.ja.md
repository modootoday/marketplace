---
summary: "Claude Codeセッション間でブラウザ作業の実行経路を選び、定型メッセージで依頼を送信したり `[claude-in-chrome-remote v1] RES` の応答を読み取ったりします。"
use-when: "このセッションに実ブラウザがなく別セッションへ作業を渡すとき、またはリモート実行のRES応答が届いたときに使います。"
not-for: "実ブラウザを使わない通常の開発作業や、接続状態の単体診断だけを行う用途には向きません。"
sample-prompts:
  - "このセッションから別セッションのClaude in Chromeへログイン確認を依頼するメッセージを作ってください。"
  - "受信した `[claude-in-chrome-remote v1] RES` の結果を読み取って次の処理を進めてください。"
---

# Claude In Chrome Remote Relay (JA catalog metadata)
