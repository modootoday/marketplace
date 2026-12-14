---
summary: "Rust unsafe 블록의 SAFETY 불변식, cxx·bindgen·mlua FFI 소유권·수명 계약, extern \"C\" C++ 예외 차단, Send/Sync, &mut 별칭 UB 및 Miri 검증을 감사합니다."
use-when: "unsafe Rust, C++/Rust FFI 심(shim), 스레드 안전성 래퍼의 건전성(soundness)과 Miri 검증 범위를 점검할 때 사용하세요."
not-for: "실행하지 않은 Miri나 cargo test 결과를 통과로 보고하거나 임의로 생성하는 용도에는 맞지 않습니다."
sample-prompts:
  - "unsafe impl Send, raw pointer의 &mut 별칭, extern \"C\"를 넘는 C++ 예외가 있는 FFI 코드를 감사해 줘"
  - "cxx/mlua 경계의 소유권 계약과 Miri 미실행 범위를 표로 정리하고 수정안을 제시해 줘"
---

# Rust Unsafe Ffi Soundness Audit (KO catalog metadata)
