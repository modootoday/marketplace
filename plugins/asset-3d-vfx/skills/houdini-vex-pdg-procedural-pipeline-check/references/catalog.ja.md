---
summary: "Houdini VEXラングル(detail/prim/point/vertexクラスと型プレフィックス)、HDAパラメータ契約、PDG/TOPsのwaitforallバリア、$HIP/$HFS相対キャッシュパス決定性を監査します。"
use-when: "Pointsラングルで型プレフィックスなしのVEX読み書き、ハードコードされたキャッシュパス、PDGでwaitforall欠落によりウェッジ完了前にROP Fetchが走る不具合を診断するときに使います。"
not-for: "対話的なルックデヴ制作や、hython/TOPsクックログなしでの実行成功判定には向きません。"
sample-prompts:
  - "Points実行のVEXで型プレフィックスなしのmyVectorを読み、C:\\Temp\\sim_$F4.bgeo.scへ書き出し、waitforallなしでROP Fetchを起動するPDG構成を監査して"
  - "HDAパラメータ契約とPDGのワークアイテム同期・$HIP相対パス設計を点検して"
---

# Houdini Vex Pdg Procedural Pipeline Check (JA catalog metadata)
