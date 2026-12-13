---
summary: "ComfyUI グラフの作成・実行前に実環境のインストール済みノード・モデル・入力型のみと照合し、不足ノードの勝手な置換を避けて型接続やバッチ対応表、失敗ログの原因を診断します。"
use-when: "ComfyUI のワークフローやバッチを組むとき、未導入のノードや LoRA・ControlNet 参照のエラーや接続不備を実環境ベースで確認したいときに使います。"
not-for: "画像そのものの生成、出力画像の出来栄え評価、他社ノードエディタの検証には向きません。"
sample-prompts:
  - "手元環境のノード一覧とチェックポイント・LoRA 一覧を貼ります。この条件で動く ComfyUI グラフか、不足ノードと型の整合性を確認してください。"
  - "ComfyUI で missing input エラーが出ました。エラーログから原因分類を特定し、接続リンクの修正前後 diff を示してください。"
---

# Comfyui Workflow Live Schema Check (JA catalog metadata)
