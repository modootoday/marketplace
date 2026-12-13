---
summary: "承認済みの抽出・マージ規約に基づき、XLIFFのunit/source/targetの役割と権限に応じたインラインコードの再構成を検証します。"
use-when: "翻訳がsourceを上書きする、必須のtargetが消える、妥当なXMLからネイティブのプレースホルダーが失われるときに使います。"
not-for: "翻訳の言語品質チェックや、すべてのコード順変更・空のtargetを一律に不正とみなす判定には向きません。"
sample-prompts:
  - "XLIFFのマージ後に訳文がsourceを上書きしてしまう原因と、インラインコードの復元処理を確認してください。"
  - "有効なXMLなのにネイティブのプレースホルダーが欠落するXLIFFファイルの構造を検証してください。"
---

# Xliff Source Target Code Handoff Check (JA catalog metadata)
