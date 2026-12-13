---
summary: "Gemini CLIでプラグイン有無のペア実行を行い、スキルの発動状況と回答品質を採点してJSON結果とHTMLレポートを出力します。"
use-when: "Gemini CLI向けプラグインのリグレッション確認やリリース前の品質チェックをするときに使います。"
not-for: "Gemini CLI以外のランタイム評価や、プラグイン自体の新規開発作業には向きません。"
sample-prompts:
  - "Gemini CLIでこのプラグインの有効時と無効時を比較評価して、HTMLレポートを作って。"
  - "リリース前の回帰確認としてGemini評価を実行し、スコアと終了コードを確認したい。"
---

# Gemini Plugin Eval (JA catalog metadata)
