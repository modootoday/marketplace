---
summary: "Cloudflare無料プランのゾーンでリダイレクトを終了する際、522エラーの空白を作らずapexとwwwに軽量なモジュールWorkerを先に割り当てて404を返し、curlで検証します。"
use-when: "ドメインの転送を止めて404を返したいとき、ゾーンを休止・廃止するとき、WAFカスタム応答がプラン外で拒否されたときに使います。"
not-for: "Workerの本格的なアプリロジック開発やwranglerバインディングのレビューには向きません。"
sample-prompts:
  - "Cloudflare無料プランのゾーンで既存のリダイレクトを廃止し、404を返すWorkerへ無停止で切り替える手順を確認したいです。"
  - "WAFのカスタム404が使えないため、apexとwwwルートに最小の404応答Workerを先に付けてcurlで確認してください。"
---

# Cf Placeholder 404 (JA catalog metadata)
