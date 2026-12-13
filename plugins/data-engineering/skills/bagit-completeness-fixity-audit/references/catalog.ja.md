---
summary: "BagItパッケージの棚卸し情報、マニフェスト、fetch記述、完全なダイジェスト検証結果を用いて、構造上の網羅性とチェックサムの完全性を切り分けて監査します。"
use-when: "簡易検証は通ったものの転送済みBagの固定性（fixity）を精査したいときや、ファイル欠落とバイト改変を区別したいときに使います。"
not-for: "破損したBagの修復や再ダウンロード、根拠のない完全性保証の発行には向きません。"
sample-prompts:
  - "移管されたBagItでfast validationは通りましたが、欠損ファイルとハッシュ不一致を切り分けて監査してください。"
  - "マニフェスト、タグマニフェスト、fetchエントリの検証ログから、このBagの構造的完全性とチェックサム結果を整理してください。"
---

# Bagit Completeness Fixity Audit (JA catalog metadata)
