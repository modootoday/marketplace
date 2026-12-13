---
summary: "COCO、YOLO、Pascal VOC間で物体検出のバウンディングボックスをズレなく変換し、画像サイズ読取・境界検証・1px以内の往復確認・クラスID対応とサンプル描画を行います。"
use-when: "検出ラベルをCOCO、YOLO、Pascal VOC間で変換して学習器へ読み込むときや、変換後に枠がズレて見えるときに使います。"
not-for: "テキストやチャット形式の学習データ検証（training-data-format-contract-check）や、検出モデルの学習・評価には向きません。"
sample-prompts:
  - "COCO形式のアノテーションをYOLO形式に変換したらボックスがズレました。画像境界と往復精度を検証してください。"
  - "Pascal VOCのXMLラベルをCOCOに変換し、クラスIDの対応表とサンプルのオーバーレイ画像を確認したいです。"
---

# Bbox Annotation Format Conversion Check (JA catalog metadata)
