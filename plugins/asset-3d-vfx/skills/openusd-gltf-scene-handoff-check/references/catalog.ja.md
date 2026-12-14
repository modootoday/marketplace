---
summary: "Blender・Unreal Engine・WebGPU/Bevy間でのOpenUSD(.usda/.usdc/.usdz)およびglTF/GLB(2.0)シーン受け渡しについて、単位・座標軸・色空間・パス可搬性・検証コマンド実行状況を監査します。"
use-when: "ツールやエンジン間の3Dシーン引き継ぎレポートに対し、スケール倍率・上下軸ズレ・PBRテクスチャ色空間・絶対パス参照の不備を検査したいときに使います。"
not-for: "3Dモデリングやシェーダー作成そのもの、未実行のバリデーションを合格扱いする用途には向きません。"
sample-prompts:
  - "BlenderからUnreal経由でglTFへ渡すシーンのmetersPerUnit=0.01、upAxis=Z、法線マップのsRGB指定、Windows絶対パスを一覧表で監査して"
  - "OpenUSDとGLBの受け渡しレポートで、usdcheckerとgltf-transform validateが未実行のまま残っていないか確認して"
---

# OpenUSD glTF Scene Handoff Check (JA catalog metadata)
