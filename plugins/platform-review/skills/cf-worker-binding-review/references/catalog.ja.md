---
summary: "デプロイ前にCloudflare Workersのサービスバインディング、シークレット分離、環境間のリソース非共有、互換日付、ルート、可観測性や制限設定をレビューします。"
use-when: "wrangler.tomlやwrangler.jsoncの変更時、KV・D1・R2・Queue・DO追加時、ローカルでは動くのにデプロイ後失敗するときに使います。"
not-for: "Workerのビジネスロジック自体の実装には向きません。"
sample-prompts:
  - "wrangler.tomlで開発環境と本番環境のD1・KVバインディングが分離できているかレビューしてください。"
  - "ローカル開発では通るのに本番デプロイしたWorkerが動きません。varsへのシークレット混入やサービスバインディングを確認してください。"
---

# Cf Worker Binding Review (JA catalog metadata)
