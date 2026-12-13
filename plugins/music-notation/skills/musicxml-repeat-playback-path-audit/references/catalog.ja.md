---
summary: "MusicXMLの反復記号やジャンプ指定、文脈依存のFine終了を、承認済みの小節遷移順と提供された再生根拠に照らして監査します。"
use-when: "インポート後にD.C.やD.S.、Coda、リピート記号は残っているのに、再生が小節を飛ばしたり誤って停止したりするときに使います。"
not-for: "楽譜の作曲や、スキーマ・記号の有無だけを見て再生が正しいと判断する用途には向きません。"
sample-prompts:
  - "D.S. al Codaの記号はあるのに再生がCodaへ飛びません。承認済みの小節順と再生ログを比較してください。"
  - "Fineでの停止位置が文脈によってずれているMusicXMLの反復ナビゲーションを監査してください。"
---

# Musicxml Repeat Playback Path Audit (JA catalog metadata)
