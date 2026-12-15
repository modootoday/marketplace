---
summary: "ROS 2 Humble/JazzyのURDF/Xacroモデル、TF2静的・動的変換、ジョイント軸符号とmimic整合性、アクチュエータのトルク/速度制限、慣性テンソルの正定値性、トピックQoS一致、cmd_vel非常停止ウォッチドッグを監査します。"
use-when: "URDF/Xacro記述、TF2ランチ・ブロードキャスタコード、ROS 2センサやモータ制御ノードをレビューするときに使います。"
not-for: "閉ループMuJoCo/Isaac SimのドメインランダマイゼーションやHIL実機安全承認には向きません。"
sample-prompts:
  - "URDFの手首ジョイントeffort=180がギアボックス上限45 N*mを超えており、ixx=0、TF2光学カメラ回転欠落、/scanのRELIABLE QoS不一致があります。監査して"
  - "ROS 2ノードのcmd_velウォッチドッグとURDF左右車輪axis符号・慣性テンソルを点検して"
---

# ROS 2 URDF, TF2, and Joint Limit Audit (JA catalog metadata)
