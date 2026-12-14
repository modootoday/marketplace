---
name: scientific-kernel-numerical-parity-audit
description: Audit optimized scientific and ML kernels (NumPy/PyTorch to C++, CUDA, Triton, or SIMD) for dtype-scoped rtol/atol parity, edge and stride corner cases, floating-point non-associativity and FMA drift, RNG stream reproducibility, and GPU/CPU benchmark warmup and synchronization hygiene. Use when reviewing kernel speedups or parity claims. Not for trusting unrun sweeps or approving async GPU timings without warmup and synchronization.
metadata:
  tier: open
  level: L3
  domain: academic-research
  install: optional
  keywords: [scientific kernel, numerical parity, rtol, atol, fp16 accumulation, triton, cuda synchronize, warmup]
  output-license: the user's own kernel audits and benchmark notes; the skill adds no third-party content
  verified-runtimes: [codex-cli]
---

# Scientific kernel numerical parity audit

Optimized CUDA, Triton, C++, and SIMD kernels frequently report bogus speedups and silent accuracy regressions when reductions drop to `fp16`, skip stability guards, omit stride/edge checks, or measure asynchronous kernel launches without warmup and synchronization. Audit both numerical contracts and benchmark methodology, and quarantine every unrun sweep or hardware timing as `NOT MEASURED / NOT VERIFIED`.

## Steps

1. **Verify accumulator precision and `rtol`/`atol` budgets.**
   - Check whether reductions (sums, mean, variance, softmax normalizers, dot products) upcast and accumulate in `float32`/`float64` even when inputs and outputs are `fp16` or `bf16`.
   - Require explicit `rtol`/`atol` tolerances per dtype (`float64`, `float32`, `bf16`, `fp16`) and reject claims of "exact numerical parity" across precision tiers.
2. **Audit numerical stability and edge-input handling.**
   - Inspect `eps` placement (inside `tl.sqrt(var + eps)` vs omitted or outside), max-subtraction in softmax, and large-magnitude cancellation hazards.
   - Check explicit coverage for `NaN`, `Inf`, `-0.0`, subnormals, zero-length axes, `N > BLOCK` tiling, and non-contiguous or strided tensor layouts.
3. **Account for FMA, non-associativity, and RNG parity.**
   - Flag parallel tree-reduction order shifts, fused multiply-add (FMA) rounding differences, and RNG seed/stream divergence across threads or blocks.
   - Verify whether reference comparisons distinguish expected floating-point drift from algorithmic bugs.
4. **Audit CPU/GPU benchmark isolation.**
   - Reject timings lacking warmup iterations, `torch.cuda.synchronize()` (or `torch.cuda.Event` elapsed timing) around measurement boundaries, and multi-iteration distribution stats.
   - Verify input shapes, memory layout, and clock/cache state are held constant between baseline and optimized kernels.
5. **Quarantine unexecuted sweeps and hardware measurements.**
   - Reject speedup or parity claims (such as "exact 4.2x parity") derived from a single ad-hoc tensor run; mark unrun dtype/edge sweeps and synchronized benchmarks `NOT MEASURED / NOT VERIFIED`.

## Quarantine rules

- Never accept async GPU wall-clock measurements lacking warmup and `torch.cuda.synchronize()` / CUDA event boundaries (`NOT MEASURED / NOT VERIFIED`).
- Never generalize a single shape/dtype check to full `float64`/`float32`/`bf16`/`fp16` or `NaN`/`Inf`/`-0.0`/non-contiguous stride parity.
- Keep code-proven precision hazards strictly separated from unexecuted hardware benchmarks.

## Output

Provide these four sections in order:
1. **Structured Audit Matrix**: table with columns `Audit Dimension`, `Observed Code / Claim`, `Numerical / Timing Risk`, `Status` (`PASS` / `FAIL` / `NOT VERIFIED`), and `Required Fix`.
2. **Verified vs Unverified Findings**: separate code-proven numerical and timing flaws from unmeasured speedup, memory-bandwidth, and full-sweep `rtol`/`atol` claims marked `NOT MEASURED / NOT VERIFIED`.
3. **Concrete Kernel & Benchmark Fixes**: exact `tl.float32` accumulator promotion, corrected `eps` and stability guards, stride/layout validation, and CUDA warmup + `torch.cuda.synchronize()` / `cuda.Event` timing harness.
4. **Exact Unexecuted Verification Steps**: exact `torch.testing.assert_close` / pytest sweep matrix (`fp64`/`float32`/`bf16`/`fp16`, `NaN`/`Inf`/`-0.0`/non-contiguous strides) and synchronized benchmark commands, marked `NOT VERIFIED`.
