---
summary: "シークレット流出防止ガードによる拒否時に認証情報の値を出さず存在やキー名のみ回答し、secret-exfil-guard.jsonへパスやCLIを追加して許可・拒否の各動作を検証します。"
use-when: ".envや認証ファイルの読み取り・送信がブロックされたときや、ガード設定にプロジェクト固有のパスやCLIを追加するときに使います。"
not-for: "漏えい済みシークレットのローテーションや、システム全般のセキュリティ診断には向きません。"
sample-prompts:
  - ".envの参照がガードに拒否されたので、値の代わりにキー名を確認し設定に新パスを追加して。"
  - "secret-exfil-guard.jsonに社内CLIを登録して、許可コマンドと拒否コマンドを1つずつ試して。"
---

# Exfil Guard Tuning (JA catalog metadata)
