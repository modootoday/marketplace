---
summary: "領収書・カード明細・請求書テキストから日付・発行元・登録番号・税抜額・消費税・合計を抽出し検算を行い、証憑不足や使途不明項目をNEEDS CONFIRMATION、未確認原本・決済突合・税務判断をNOT OBSERVED / NOT VERIFIEDとして隔離します。"
use-when: "経理やバックオフィス担当者が仕訳入力や月次決算の前に、領収書と請求書の証憑不備や検算ズレを整理するときに使います。"
not-for: "月次キャッシュフロー増減分析（cashflow-variance-bridge）、銀行明細の残高突合（financial-document-intake-tieout）、正式な税務申告助言には向きません。"
sample-prompts:
  - "四半期締め用に集まった領収書と請求書テキストの税抜＋消費税の検算ズレ、登録番号の欠落、使途未確定項目を整理してください。"
  - "日付不鮮明や税額内訳なしのレシートが混在する経費データから、仮仕訳区分と要確認証憑リストを作成してください。"
---

# Receipt And Tax Invoice Evidence Prep (JA catalog metadata)
