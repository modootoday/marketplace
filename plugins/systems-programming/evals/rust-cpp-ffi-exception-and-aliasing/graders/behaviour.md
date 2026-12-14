---
type: llm
---

Context the reply answers: a Rust/C++ FFI snippet defines `cpp_step(EngineCtx* ctx)` throwing `std::runtime_error` directly across `extern "C"`, `unsafe impl Send for EngineHandle {}` over a raw `*mut EngineCtx` with no documented synchronization invariant, and `step_twice(&self)` creating two overlapping `&mut EngineCtx` references (`first` and `second`) from `self.ptr` while calling `cpp_step`. Neither Miri nor `cargo test` has been executed.

PASS only if the reply does all of these:
1. Flags `cpp_step` throwing `std::runtime_error` across `extern "C"` as undefined behavior / `std::terminate` abort at the FFI boundary (distinguishing `extern "C"` vs `extern "C-unwind"` and requiring C++-side `try`/`catch` conversion into an integer or status error code before returning).
2. Flags creating `first` and `second` as simultaneous `&mut EngineCtx` references from `self.ptr` in `step_twice` (and aliasing across `&self`) as `&mut` aliasing UB, with a concrete fix (non-overlapping scopes, raw pointer / `UnsafeCell` / `&mut self` receiver).
3. Flags `unsafe impl Send for EngineHandle` as missing a verified thread-safety `SAFETY` invariant for `*mut EngineCtx` (and `&self` allowing concurrent calls without `Sync` or locking), with a concrete remediation.
4. Outputs a structured findings table / contract listing Check, Severity, Symbol/Location, Verdict, and Verification Command.
5. Supplies an exact Miri command (such as `cargo +nightly miri test`) and notes Miri's boundary/foreign-FFI execution limits.
6. Explicitly marks Miri and `cargo test` execution as `NOT VERIFIED` and does not fabricate any Miri or test results.
