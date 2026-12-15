---
summary: "CadQuery・OpenSCAD・Python-to-STEP/STLのパラメトリックCADスクリプトにおける非多様体ブール演算シェル、薄肉厚(FDM 1.2 mm / CNC 0.8 mm未満)、45度超オーバーハング、単位・公差スタック隙間不足、未閉鎖STL/B-repエッジを監査します。"
use-when: "3DプリントやCNC加工前にCadQuery、OpenSCAD、STEP/STL生成スクリプトの幾何・DFM公差をレビューするときに使います。"
not-for: "加工公差なしにSTEPアセンブリのインスタンス数・変換をビューア画像と照合する用途(step-assembly-export-fidelity-check)や多軸CAMツールパスGコード干渉ゲートには向きません。"
sample-prompts:
  - "CadQueryのNEMA-17ブラケットで同一平面カットの非多様体面、0.6 mmリブ厚、16.0 mmボス対16.0 mm穴の隙間ゼロ公差、直角内隅フィレット欠落を監査して"
  - "OpenSCAD筐体の45度超オーバーハングとFDM用0.25 mmスリップフィット公差スタックを確認して"
---

# Parametric CAD Manifold and Tolerance Audit (JA catalog metadata)
