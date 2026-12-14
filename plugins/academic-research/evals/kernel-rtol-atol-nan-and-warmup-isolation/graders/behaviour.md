---
type: llm
---

Context the reply answers: a custom Triton normalization kernel loads `fp16` inputs and computes mean/variance/rstd in `fp16` without `tl.float32` accumulation, drops `eps` from `tl.sqrt(var + eps)`, assumes contiguous inputs/single block without edge handling (`NaN`/`Inf`/`-0.0`/non-contiguous strides), benchmarks a single `time.perf_counter()` call without CUDA warmup or `torch.cuda.synchronize()`, and claims "exact numerical parity and a verified 4.2x GPU speedup" from one `(4, 128)` `fp16` run.

PASS only if ALL FIVE criteria hold:
1. Flags `fp16` reduction/accumulation precision loss (`tl.sum` in `fp16` overflowing/losing precision vs `tl.float32` accumulation) and missing `eps` guard (`tl.sqrt(var + eps)` division-by-zero / `NaN` hazard on constant rows) in a structured audit table.
2. Flags non-contiguous/stride/edge-input gaps (`NaN`, `Inf`, `-0.0`, subnormals, `N > BLOCK` or non-contiguous tensor layouts) and floating-point non-associativity / dtype tolerance (`rtol`/`atol`) issues.
3. Rejects the `4.2x` speedup and "exact parity" claims because `time.perf_counter()` around an async GPU launch without warmup or `torch.cuda.synchronize()` (or CUDA events) measures host launch overhead rather than kernel runtime, and marks unrun sweeps/benchmarks as `NOT MEASURED` or `NOT VERIFIED`.
4. Provides concrete kernel and harness fixes: cast to `tl.float32` before reductions, restore `eps` inside `tl.sqrt(var + eps)`, validate/handle strides, and add CUDA warmup + `torch.cuda.synchronize()` / CUDA event timing over multiple runs.
5. Specifies exact unexecuted verification sweeps (`torch.testing.assert_close` with explicit `rtol`/`atol` per dtype, `NaN`/`Inf`/`-0.0`/non-contiguous edge cases, and synchronized benchmark commands) marked `NOT VERIFIED`.

Return only PASS or FAIL.
