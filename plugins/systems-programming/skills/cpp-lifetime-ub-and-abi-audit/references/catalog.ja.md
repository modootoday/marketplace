---
summary: "C++17/20/23のRAII寿命、UAF・イテレータ無効化・厳密なエイリアシング・符号付きオーバーフローUB、ABI/extern \"C\"境界、CMake可視性とサニタイザゲートを監査します。"
use-when: "C++ヘッダ、プラグインABI境界、コンテナ更新処理の安全性およびASan/UBSan/TSan検証ゲートを確認するときに使います。"
not-for: "未実行のサニタイザやビルド結果を推測で合格扱いする用途には向きません。"
sample-prompts:
  - "extern \"C\"境界にstd::stringを含むC++20プラグインAPIの寿命・UB・ABI問題を表形式で監査して"
  - "std::vector再確保時の参照無効化とstring_viewダングリングを検出し、CMakeのASan/UBSan実行コマンドを提示して"
---

# Cpp Lifetime Ub And Abi Audit (JA catalog metadata)
