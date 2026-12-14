---
summary: "RustのBevy 0.15/0.16+クレートをCargo.lockのバージョンに厳密固定して監査し、Without<>欠如によるECS Query B0001パニック、Transform伝播とResultシステムエラー、wgpuバッファの16/256バイト整列とCOPY_DSTパニックを検査します。"
use-when: "Bevy ECSシステムのQuery競合(B0001)、スケジュール順序、Cargo.lockバージョン整合、wgpuバッファ/テクスチャコピーの整列やusage不足を監査するときに使います。"
not-for: "ゲームデザインの立案や、cargo test/clippyを実行せずに合格扱いする用途には向きません。"
sample-prompts:
  - "Bevy 0.16コードでWithout<>なしの2つの&mut Transform Queryがあり、wgpuコピー処理でCOPY_DSTと256バイトbytes_per_row整列が抜けています。監査して"
  - "Cargo.lock固定ルールとwgpu 256バイト整列修正案、未実行のcargo検証コマンドを一覧にして"
---

# Bevy ECS Schedule and wgpu Safety Check (JA catalog metadata)
