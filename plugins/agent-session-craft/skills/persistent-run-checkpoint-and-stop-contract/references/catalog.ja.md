---
summary: "長時間の無人自律エージェントループ（Persistent ModeやC++/Rust/3D大規模リファクタリング）向けに、定期チェックポイント、偽陽性完了の禁止、連続リグレッション時のロールバック、停止・エスカレーション契約を定義します。"
use-when: "自律コーディングループがexit 0や空の検索結果を合格と誤認したり、テストを壊したままコミットを重ねたりするのを防ぐガードレールを設計するときに使います。"
not-for: "単発の3回連続失敗からの診断切り替え（repeated-failure-debug-escalation）や進捗ブリーフィング（session-status-briefing）には向きません。"
sample-prompts:
  - "3D C++/Rustレンダラーの自律リファクタリングでシェーダー警告でもexit 0を合格扱いしスワップチェーンのリサイズを壊したため、チェックポイントとロールバック契約を設計して"
  - "Persistent Mode実行前に、偽の成功判定を禁止する検証ルールと連続2回リグレッション時の巻き戻し・予算上限停止条件を決めて"
---

# Persistent Run Checkpoint And Stop Contract (JA catalog metadata)
