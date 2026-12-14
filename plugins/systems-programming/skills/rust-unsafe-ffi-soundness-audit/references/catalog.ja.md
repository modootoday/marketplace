---
summary: "RustのunsafeブロックにおけるSAFETY不変条件、cxx・bindgen・mluaのFFI所有権と寿命契約、extern \"C\"越境のC++例外抑止、Send/Sync、&mutエイリアシングUBおよびMiri検証を監査します。"
use-when: "unsafe Rust、C++/Rust FFIシム、スレッド安全ラッパーの健全性(soundness)とMiri検証範囲を確認するときに使います。"
not-for: "未実行のMiriやcargo testの結果を合格と推測報告する用途には向きません。"
sample-prompts:
  - "unsafe impl Send、生ポインタからの&mutエイリアシング、extern \"C\"越えのC++例外を含むFFIコードを監査して"
  - "Miriで実行できないFFI境界を含め、検証コマンドとNOT VERIFIED範囲を表にまとめて"
---

# Rust Unsafe Ffi Soundness Audit (JA catalog metadata)
