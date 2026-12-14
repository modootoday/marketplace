---
summary: "Roblox Luauスクリプトの--!strict型安全性(anyやメタテーブルキャスト検査)、RemoteEvent/RemoteFunctionのサーバー権限検証(クライアント送信の価格や数量の不信、typeof・境界・レート制限)、Parallel LuauのActor/task.desynchronize/task.synchronize/SharedTable安全性を監査します。"
use-when: "Robloxサーバーのリモートハンドラ脆弱性、クライアント値信頼バグ、--!strict欠如、Actor並列区間でのInstance変更エラーを監査するときに使います。"
not-for: "ゲーム内経済バランス設計や、未実行のStudio Playtestを合格扱いする用途には向きません。"
sample-prompts:
  - "RemoteEvent.OnServerEventがクライアントのitemCostとquantityを信頼しており、Actorスクリプトがtask.desynchronize()内でInstance.Positionを直接変更しています。監査して"
  - "--!strict化とtypeof/NaN/レート制限、task.synchronize()の修正版と未検証項目をまとめて"
---

# Roblox Luau Client-Server and Parallel Audit (JA catalog metadata)
