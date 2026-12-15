---
summary: "Blender・Remotion・Manim・画面収録クリップとTTS/BGM/SFXステムを決定論的FFmpegフィルタグラフで統合し、CFR正規化、2-pass -14/-16 LUFSラウドネス、サイドチェインダッキング、字幕境界、yuv420p+faststart、16:9・9:16セーフクロップを出力します。"
use-when: "異なるフレームレートやVFR混在ソースの連結でタイムベース・SAR不整合、BGMの音量過多、9:16縦型クロップ時の字幕切れを防ぎたいときに使います。"
not-for: "単一生成クリップのコーデックやフレーム単位プロンプト再生成チェック（generated-video-clip-spec-check）には向きません。"
sample-prompts:
  - "29.97fpsの画面収録、60fpsのBlender PNG連番、VFRスマホ映像を連結する際、-14 LUFS 2-pass正規化とTTSダッキング、9:16セーフクロップを修正してください。"
  - "yuv420pとfaststartが抜けたFFmpegの16:9および9:16出力スクリプトを監査してください。"
---

# FFmpeg Mastering and Multiformat Assembly (JA catalog metadata)
