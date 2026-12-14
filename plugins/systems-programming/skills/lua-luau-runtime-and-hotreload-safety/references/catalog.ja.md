---
summary: "Lua 5.1/5.4/LuaJITおよびLuauの1始まり添字、疎テーブルの#t長未定義、C-APIスタック規律とGC固定、ホットリロード時のグローバル・アップバリュー汚染、Luau --!strictのメタテーブル落とし穴を監査します。"
use-when: "組み込みLua/Luauスクリプト、Cホストバインディング、ホットリロード処理の実行時安全性を検査するときに使います。"
not-for: "未提供のベンチマーク数値やテスト結果を推測で報告する用途には向きません。"
sample-prompts:
  - "t[2] = nil後の#t参照、lua_checkstackとlua_popを欠くC-APIループ、_G汚染ホットリロードを監査して"
  - "Lua 5.4ホストとスクリプトの不具合修正案および未検証ベンチマークの扱いを含めて報告して"
---

# Lua Luau Runtime And Hotreload Safety (JA catalog metadata)
