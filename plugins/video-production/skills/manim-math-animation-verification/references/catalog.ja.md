---
summary: "ManimスクリプトにおけるManim Community(manim)と3b1b ManimGL(manimlib)のAPI混在、LaTeXマクロ/エスケープ、画面バウンディングボックス・はみ出し/重なり、音声キューシートに対するrun_time/Wait合計、品質フラグ(-ql/-qh/-qk)を監査します。"
use-when: "Manim CEコードにInteractiveSceneやShowCreationが混入している場合や、横長MathTexの画面切れ・ラベル重なり・ナレーション尺ずれを検証するときに使います。"
not-for: "絵コンテ制作、AI動画生成、実際のレンダー出力や実行ログなしでの映像合格判定には向きません。"
sample-prompts:
  - "from manim import * にInteractiveSceneとShowCreationが混在し、UP * 3.8付近の横長MathTexがはみ出すスクリプトと18秒ナレーション尺との整合を監査して"
  - "ManimスクリプトのLaTeXコンパイル衛生、バウンディングボックス検査、-qlテストと-qh本番レンダリング手順を確認して"
---

# Manim Math Animation Verification (JA catalog metadata)
