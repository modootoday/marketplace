---
name: rust-unsafe-ffi-soundness-audit
description: Audit Rust unsafe blocks and FFI boundaries (cxx, bindgen, mlua, and raw extern "C") for missing SAFETY invariant proofs, ownership and lifetime contract mismatches, C++ exceptions unwinding across extern "C" into Rust, unsound Send/Sync impls, &mut aliasing UB, and Miri or cargo test verification gaps. Use when reviewing unsafe Rust, C++/Rust FFI shims, or thread-safety wrappers. Not for executing Miri when foreign FFI symbols cannot run or fabricating unexecuted Miri or cargo test outputs.
metadata:
  tier: open
  level: L3
  domain: systems-engineering
  install: optional
  keywords: [rust, unsafe, ffi, safety-invariant, cxx, bindgen, mlua, extern-c-unwind, aliasing, miri]
  output-license: the user's own source and audit results; the skill adds no third-party content
  verified-runtimes: [codex-cli]
---

# Rust Unsafe and FFI Soundness Audit

Sound `unsafe` Rust requires proving every invariant the compiler can no longer check, especially where raw pointers, threads, and C++ foreign calls cross FFI boundaries. Audit every `unsafe` block and FFI shim against explicit invariants, supply exact Miri and `cargo test` commands, and never report unexecuted checks as passing.

## Audit Scope and Steps

1. **Inventory `unsafe` blocks, traits, and FFI declarations**:
   - Record each `unsafe fn`, `unsafe {}` block, `unsafe impl`, and `extern "C"` / `extern "C-unwind"` signature, plus whether `cxx`, `bindgen`, `mlua`, or hand-written shims own the boundary.
   - Note whether `cargo test`, `cargo +nightly miri test`, or sanitizers have been executed or remain unrun.
2. **Require explicit `// SAFETY:` invariant proofs**:
   - Verify every `unsafe` block documents and satisfies preconditions: pointer non-nullness, alignment, initialization, valid enum/bool bit-patterns, provenance/allocation bounds, and lifetime bounds tying borrows to an owning handle (`PhantomData` or explicit lifetime parameter).
   - For `cxx`, `bindgen`, and `mlua`: verify who allocates and frees (`CString::into_raw` matched by `CString::from_raw` on the same allocator; `UniquePtr`/`SharedPtr` ownership vs raw pointer borrow; `mlua::UserData` lifetime and `Send`/`Sync` bounds matching Lua state threading).
3. **Prevent C++ exception unwinding across `extern "C"`**:
   - Flag any C++ function or callback invoked through `extern "C"` that can throw (`std::runtime_error`, `std::bad_alloc`, or non-`noexcept` C++ calls) without catching on the C++ side before returning.
   - Always distinguish **`extern "C"` vs `extern "C-unwind"`** explicitly in your FFI boundary finding: `extern "C"` is strictly non-unwinding in Rust (a foreign exception unwinding across `extern "C"` triggers undefined behavior / `std::terminate` abort), whereas `extern "C-unwind"` is the ABI specifically intended to permit cross-language unwinding. Even when noting `extern "C-unwind"`, recommend keeping `extern "C"` and wrapping the C++ body in `noexcept` with `try { ... } catch (...)` to translate all exceptions into integer/enum status codes or out-error buffers before returning.
4. **Audit `unsafe impl Send` and `unsafe impl Sync`**:
   - Flag manual `unsafe impl Send` or `unsafe impl Sync` on raw-pointer wrappers or FFI handles lacking a concrete concurrency invariant, and **explicitly distinguish `Send` vs `Sync` when `&self` methods mutate or pass `*mut T` across FFI**: `Send` authorizes transferring ownership across threads, whereas concurrent `&self` access across threads requires `Sync` (or interior synchronization such as `Mutex`/`RwLock` serializing all Rust and C++ accesses), and omitting `Sync` does not prevent `&self` re-entrancy or alias bugs on a single thread (require `&mut self` or interior locking alongside a verified `SAFETY` contract, or remove `unsafe impl Send` with `PhantomData<*mut T>` to keep `!Send + !Sync`).
5. **Audit `&mut` aliasing and Stacked/Tree Borrows UB**:
   - Explicitly classify creating two active `&mut T` references (or mutating/deriving `&mut T` through shared `&self` without `UnsafeCell`) to the same allocation as **immediate undefined behavior (UB)** under Stacked/Tree Borrows, even if no write occurs yet. Flag converting raw pointers (`*mut T`) to `&mut T` across overlapping calls or re-entrant FFI callbacks.
   - Require keeping raw pointers as `*mut T` until inside a short non-overlapping critical section, using `UnsafeCell` / `Mutex` / interior-mutability wrappers, or changing shared `&self` receivers to `&mut self` (never passing overlapping `&mut T` across FFI).
6. **Miri and `cargo test` verification gates**:
   - Supply exact commands (`cargo +nightly miri test` with `MIRIFLAGS="-Zmiri-strict-provenance"` when applicable, and `cargo test --all-targets`) to test pure-Rust unsafe abstractions and mocked FFI shims.
   - Explicitly note Miri's limitation: Miri cannot directly execute linked C/C++ foreign object code (`-Zmiri-disable-isolation` does not execute arbitrary C++ libraries), so C++ boundaries also require ASan/UBSan integration tests (`cargo test` linked with `-fsanitize=address,undefined`).
7. **Strict non-fabrication rule**:
   - NEVER claim Miri, `cargo test`, `clippy`, or ASan/UBSan runs passed unless actual command output from this session or user-supplied logs was observed.
   - Mark every unexecuted Miri, `cargo test`, or C++ sanitizer check explicitly as `NOT VERIFIED`.

## Required Output

Present a structured findings table with these exact columns:

| Check | Severity | Symbol/Location | Verdict | Verification Command |
| --- | --- | --- | --- | --- |

- `Severity`: `CRITICAL`, `HIGH`, `MEDIUM`, `LOW`, or `INFO`.
- `Verdict`: `FAIL`, `PASS`, or `NOT VERIFIED`.
- Follow the table with:
  1. Concrete remediation for each `FAIL` finding (explicitly contrasting `extern "C"` vs `extern "C-unwind"` with a C++ `noexcept`/`try-catch` status shim, classifying `&mut`/raw-pointer/`&self` aliasing as **undefined behavior** with a non-overlapping/`&mut self` fix, and `Send` vs `Sync` / `&self` locking or `PhantomData` removal).
  2. Exact `cargo +nightly miri test` and `cargo test --all-targets` commands, explicitly stating that Miri cannot directly execute linked native C++ FFI object code (requiring a Rust mock/stub for Miri plus native ASan/UBSan tests).
  3. Explicit `NOT VERIFIED` section listing every unexecuted verification step.
