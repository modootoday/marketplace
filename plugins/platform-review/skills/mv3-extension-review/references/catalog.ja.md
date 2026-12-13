---
summary: "リリース前にChrome Manifest V3拡張のアーキテクチャ（随時終了されるService Workerと状態永続化、コンテキスト間通信、分離、最小権限、リモートコード排除）を検証します。"
use-when: "Manifest V3拡張の開発やレビュー、V2からの移行、アイドル状態後に動作が止まる不具合の調査をするときに使います。"
not-for: "ストア掲載文面のチェックや審査ポリシーのレビューには向きません。"
sample-prompts:
  - "数分放置してService Workerが落ちると状態が消えるMV3拡張の設計をレビューしてください。"
  - "Manifest V2からV3へ移行したコードで、ホスト権限の最小化とメッセージングに問題がないか見てください。"
---

# Mv3 Extension Review (JA catalog metadata)
