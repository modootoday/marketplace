---
summary: "3D Gaussian Splatting(.ply/.splat/.spz)とメッシュ併用パイプラインのソート順、SH次数メモリ消費、オーバードロー/アルファ閾値、メッシュLOD遷移、モバイルWebGPU VRAM予算を監査します。"
use-when: "3DGSアセットのSHメモリ超過、カメラ回転時のアルファブレンド破綻、メッシュLODポッピング、モバイルWebGPU VRAM上限(例: 256MB)超過を診断するときに使います。"
not-for: "3DGS学習パイプライン構築、フォトグラメトリ撮影、実測GPUキャプチャなしでのフレーム時間やVRAM合格判定には向きません。"
sample-prompts:
  - "420万スプラットの非圧縮SH-3 .plyと単一ハイポリメッシュを使うモバイルWebGPU(256MB上限)シーンのVRAMとソート不具合を監査して"
  - "3DGSと不透明メッシュの合成パスで、アルファ打ち切り、ラディックスソートのバッファ容量、LOD閾値設定を点検して"
---

# Gaussian Splatting And Mesh Lod Budget Check (JA catalog metadata)
