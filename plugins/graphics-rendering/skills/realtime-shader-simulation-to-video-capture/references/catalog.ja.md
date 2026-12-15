---
summary: "GLSL・WGSLの流体・パーティクル・SDFリアルタイムシェーダーシミュレーションをオフスクリーンで決定論的動画キャプチャする際、u_timeのフレーム固定、RGBA16F精度、単一sRGB変換、256バイト整列リードバックとFFmpeg rawvideo出力を検証します。"
use-when: "ヘッドレスブラウザでのシェーダー録画におけるMediaRecorderのフレーム落ち、RGBA8クランプ、二重ガンマ、bytesPerRow整列ミスを監査・修正するときに使います。"
not-for: "静的Vulkan/wgpu API同期レビュー(gpu-shader-layout-and-sync-audit)や一般的なメッシュLOD予算点検(gaussian-splatting-and-mesh-lod-budget-check)には向きません。"
sample-prompts:
  - "60fps 1080p Navier-Stokes流体録画のperformance.now()フレーム落ち、RGBA8速度クランプ、二重ガンマ変換を監査して"
  - "WebGPUの256バイトbytesPerRowパディング除去とFFmpeg rawvideoパイプラインの実装漏れを指摘して"
---

# Realtime Shader Simulation to Video Capture (JA catalog metadata)
