---
summary: "新規リポジトリや Phase 0 設計段階で src/ コードを書く前に、Gate 0 ガバナンス文書（GOVERNANCE.md、CONVENTIONS.md、SOT_INDEX.md、ADR-001〜004）、移植可能な Git/CI/SemVer 規約、およびモジュール型コア＋薄いラッパー構成を確立します。"
use-when: "新規プロジェクトを仕様駆動（spec-first）で立ち上げるとき、Gate 0 文書一式や pre-1.0（v0.x/RC）破壊的変更方針、CI 規約の確認、境界設計を決めるときに使います。"
not-for: "既存コードベースの単発バグ修正、単独の ADR や計画書の編集、または Gate 0 承認後の本番 src/ 実装作業には向きません。"
sample-prompts:
  - "Rust コア＋Lua スクリプト＋TypeScript CLI ラッパーの新規プロジェクトを立ち上げたい。src/ は書かずに Gate 0 文書と境界設計をまとめてほしい。"
  - "v0.3.0-rc.1 で破壊的な CLI 変更が必要だが、互換シムを残すべきか、組織の .github テンプレート未確認のまま CI ランナーラベルを決めてよいか判断してほしい。"
  - "非公開の仕様ルート（.spec/）、ルールの一元管理、依存関係のセキュリティ基準、SemVer リリース方針を含むブートストラップ設計を作成して。"
---

# Spec-First Project Bootstrap (JA catalog metadata)
