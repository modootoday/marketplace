---
summary: "指示ファイルと結果ファイル、明示的な権限、単発起動と制約条件を整えて、別のエージェントCLIへ範囲を限定した実装や監査作業を引き継ぎます。"
use-when: "Claude CodeやCodex CLI、Gemini CLIなど別ランタイムへ作業をオフロードしたり引き継ぎ準備をするときに使います。"
not-for: "既存結果への独立したセカンドオピニオン取得(cross-runtime-second-opinion)には向きません。"
sample-prompts:
  - "このモジュール監査を別のエージェントCLIに任せるための指示ファイルと制約を組んで。"
  - "他ランタイムに委任した作業の実行用ハンドオフを作り、成果物の確認基準も添えて。"
---

# Cross Runtime Delegation (JA catalog metadata)
