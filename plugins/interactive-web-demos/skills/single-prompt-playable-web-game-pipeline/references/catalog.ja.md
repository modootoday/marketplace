---
summary: "単一プロンプトで生成されたThree.js・WebGL・Canvas 2Dブラウザゲームの固定タイムステップ物理演算、状態遷移リセット時の解放処理、入力・WebAudio復帰、Playwrightスモーク検証を監査します。"
use-when: "コード駆動のプレイ可能なWebゲームや3Dシューターのフレームレート独立性、再スタート時のリーク、ブラウザ入力耐性を点検するときに使います。"
not-for: "データ可視化バインディング検査(interactive-3d-explorer-data-binding-check)や長時間ゲームバランス調整ループには向きません。"
sample-prompts:
  - "単一ファイルのThree.jsサバイバルシューターにおける120Hz倍速バグ、Restart時のリーク、WebAudio自動再生失敗を監査して"
  - "ブラウザゲームの固定タイムステップ実装とpointerlock/resize復帰、未実行のPlaywrightスモーク確認漏れを指摘して"
---

# Single-Prompt Playable Web Game Pipeline (JA catalog metadata)
