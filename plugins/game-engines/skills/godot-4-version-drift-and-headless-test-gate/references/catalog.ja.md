---
summary: "Godot 4.4/4.5+プロジェクトのproject.godotバージョンや.uid・APIのズレを監査し、stderrにSCRIPT ERRORや警告が残るheadless exit 0の誤合格を却下し、GUT/gdUnit4テストとSceneTreeスレッド安全性(call_deferred)を検証します。"
use-when: "Godot 4のGDScript/C#/GDExtensionコード、.uidリソース警告、ヘッドレスCIログのexit 0判定、ワーカースレッドからのSceneTree操作を監査するときに使います。"
not-for: "ゲームロジックの新規実装や、未実行のGUT/gdUnit4スイートを合格扱いする用途には向きません。"
sample-prompts:
  - "Godot 4.5のheadless実行がexit 0で終了しましたが、stderrにNavigationAgent3DのSCRIPT ERRORと.uid警告があり、スレッドから直接add_child()を呼んでいます。CIゲートを監査して"
  - "project.godotのバージョンに合わせてGDScriptのAPIドリフトとGUT/gdUnit4ヘッドレス検証コマンドを整理して"
---

# Godot 4 Version Drift and Headless Test Gate (JA catalog metadata)
