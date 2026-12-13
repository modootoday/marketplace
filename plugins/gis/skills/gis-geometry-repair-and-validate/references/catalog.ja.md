---
summary: "複数ポリゴンレイヤの妥当性エラーを集計し、CRS・属性マッピング、指定手法での修復、前後面積や隙間・重複の照合、変更ID記録までの統合計画を立てます。"
use-when: "ポリゴンに不正ジオメトリがあるときや、CRS・項目名が異なる複数レイヤを1つのGeoPackageに統合したいときに使います。"
not-for: "ラスター処理（raster-nodata-and-scaling参照）、法的境界の判定、妥当性チェックなしでの統合処理代行には向きません。"
sample-prompts:
  - "地域ごとにCRSと項目名が違う5つのポリゴンを、ジオメトリ検証と修復ログを残して1つのGeoPackageへ統合する手順を組んでください。"
  - "自己交差エラーが多い筆ポリゴン群の修復前後で件数・面積と隙間や重複を確認する検証プランを作ってください。"
---

# Gis Geometry Repair And Validate (JA catalog metadata)
