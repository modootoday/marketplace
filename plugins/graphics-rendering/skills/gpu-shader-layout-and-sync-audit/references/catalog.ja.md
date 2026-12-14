---
summary: "WGSL・GLSL・HLSLバッファとC++/Rustホスト構造体のバイト整列(std140/std430/WGSL)、Vulkan/WebGPUバリア、画像レイアウト遷移、DEVICE_LOST要因を監査します。"
use-when: "ホスト構造体とシェーダUBO/SSBOのオフセット不一致、パイプラインバリア欠落、画像レイアウト遷移不備、GPU検証レイヤ設定を確認するときに使います。"
not-for: "シェーダの見た目調整やアセット制作、実機GPU検証ログなしでの実行成功判定には向きません。"
sample-prompts:
  - "C++構造体とGLSL std140 UBOのvec3整列ずれをバイトオフセット表で検証し、Vulkanのコンピュート->フラグメント間のバリア欠落を指摘して"
  - "WGSL uniformバッファの16バイト整列違反とVK_ERROR_DEVICE_LOSTにつながる同期ハザードを監査して"
---

# Gpu Shader Layout And Sync Audit (JA catalog metadata)
