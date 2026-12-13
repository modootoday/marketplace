---
summary: "OME顕微鏡画像の書き出しと再取り込みの前後で、物理量やシリーズ・IFD・ZCTプレーンの対応関係が保たれているか比較します。"
use-when: "画素は変わらないのに、スケールや時間間隔、チャンネル、プレーン順序が変化したときに使います。"
not-for: "生物学的な解釈、OCRの位置合わせ、Web画像のリサイズ、スクリーンショットやDPIからの校正値推測には向きません。"
sample-prompts:
  - "OME-TIFFを書き出して再読み込みしたら時間間隔とZCT順がずれたので、メタデータを比較して"
  - "変換前後のOMEファイルでシリーズとIFDの対応、および物理スケールが一致するか検証して"
---

# Ome Series Calibration Roundtrip Check (JA catalog metadata)
