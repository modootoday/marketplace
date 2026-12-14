---
summary: "C++/Rust/WebGPU/Three.jsのコード駆動3Dレンダラとヘッドレス動画パイプラインについて、座標系・NDC深度・Reverse-Z・固定dt・256バイト読戻し整列・FFmpeg連結規約を検証します。"
use-when: "プロシージャル3Dレンダラやオフスクリーン連番書き出し->MP4/WebM処理で、軸不一致、Zファイティング、壁時計dtの非決定性、bytesPerRow整列不備を監査するときに使います。"
not-for: "DCCツールでのモデリング、シェーダstd140オフセットやVulkanバリア監査、未実行レンダリングの合格判定には向きません。"
sample-prompts:
  - "1280x720のWebGPUヘッドレスレンダラ仕様について、Z-upとY-upの混在、near=0.001/far=100000、bytesPerRow=width*4、wall-clockデルタの問題を監査して"
  - "Reverse-Z投影、固定dtループ、FFmpeg rawvideoパイプ契約のチェック表を作成して"
---

# Code Driven 3d Renderer Pipeline (JA catalog metadata)
