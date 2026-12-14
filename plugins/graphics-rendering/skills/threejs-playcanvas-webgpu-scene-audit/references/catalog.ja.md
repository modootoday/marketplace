---
summary: "Three.js(WebGPURenderer/TSL)およびPlayCanvas(WebGPU/WebGL2)シーンのバックエンドフォールバック、InstancedMeshバッチング、色空間とACESトーンマッピング整合、DPR上限、dispose()漏れを監査します。"
use-when: "ルート遷移時のGPUリソース解放漏れ、4x RetinaでのDPR無制限設定、LinearSRGBColorSpace出力の破綻、大量ドローコールを監査するときに使います。"
not-for: "オフラインDCCアセット制作や、実ブラウザのプロファイル計測なしでの動作合格判定には向きません。"
sample-prompts:
  - "ルート切替ごとにdispose()せずWebGPURendererターゲットとジオメトリを生成し、900個のプロップを非インスタンス描画しているThree.jsビューアを監査して"
  - "PlayCanvasのWebGPU/WebGL2フォールバック初期化とACESトーンマッピング/色空間設定、ResizeObserver解放漏れを確認して"
---

# Threejs Playcanvas Webgpu Scene Audit (JA catalog metadata)
