---
name: cpp-lifetime-ub-and-abi-audit
description: Audit modern C++17/20/23 code and CMake plugin boundaries for RAII lifetime defects, use-after-free, iterator and reference invalidation, strict-aliasing and signed-overflow UB, vtable/struct ABI compatibility across Itanium vs MSVC and extern "C" boundaries, CMake target visibility, and ASan/UBSan/TSan sanitizer gates. Use when reviewing C++ headers, plugin ABIs, container mutations, or sanitizer readiness. Not for executing builds when no toolchain output is supplied or fabricating unexecuted ASan/UBSan/TSan results.
metadata:
  tier: open
  level: L3
  domain: systems-engineering
  install: optional
  keywords: [cpp, lifetime, undefined-behavior, abi, extern-c, cmake, asan, ubsan, tsan]
  output-license: the user's own source and audit results; the skill adds no third-party content
  verified-runtimes: [codex-cli]
---

# C++ Lifetime, UB, and ABI Audit

Memory safety and ABI stability in C++17/20/23 break silently at ownership, container reallocation, and shared-library boundaries. Inspect source contracts statically, tie every defect to a concrete fix and sanitizer or compiler gate, and never claim runtime checks passed unless actual execution output is observed.

## Audit Scope and Steps

1. **Identify build and ABI context first**: note the C++ standard (`C++17`/`C++20`/`C++23`), compiler/ABI (Itanium C++ ABI on Linux/macOS vs MSVC ABI on Windows), linkage boundary (static archive vs DLL/SO plugin boundary), and whether compiler/sanitizer outputs were supplied or not run.
2. **RAII lifetime and use-after-free**:
   - Check non-owning views (`std::string_view`, `std::span`, raw pointers, references) bound to temporaries, local variables, or moved-from buffers.
   - Check lambda captures (`[&]`, `[this]`) outliving stack frames or `this`, and `std::unique_ptr`/`std::shared_ptr` ownership cycles or raw-pointer escapes before destruction.
3. **Iterator and reference invalidation**:
   - Flag holding iterators, pointers, or references into `std::vector`, `std::deque`, or `std::unordered_*` across mutating calls (`push_back`, `emplace_back`, `insert`, `rehash`) that can reallocate or relocate buckets.
   - Require index-based access, `reserve()` with capacity invariant, stable-address containers, or re-lookup after mutation.
4. **Strict aliasing and signed-overflow UB**:
   - Flag pointer type-punning via `reinterpret_cast` or C-style casts violating strict aliasing; require `std::bit_cast` (C++20) or `std::memcpy` into a trivially copyable target.
   - Flag signed integer arithmetic that can overflow on untrusted/boundary inputs, uninitialized reads, out-of-bounds pointer arithmetic, and missing `std::launder` / placement-new lifetime rules.
5. **ABI compatibility and `extern "C"` boundaries**:
   - Flag passing or returning non-standard-layout, template, or owning C++ standard library types (`std::string`, `std::vector`, `std::function`, `std::optional`) across `extern "C"` or DLL/SO plugin boundaries where caller and callee may use different runtimes, allocators, or ABIs (Itanium vs MSVC name mangling, vtable layout, struct padding/packing, exception unwind tables).
   - Require C ABI structs (`extern "C"` with fixed-width `stdint.h` fields, pointer + length views, or opaque handles with explicit create/destroy functions and integer status codes; never let C++ exceptions escape `extern "C"`).
6. **CMake target visibility and sanitizer gates**:
   - Check `target_compile_definitions`, `target_compile_options`, and `target_include_directories` visibility (`PRIVATE` vs `PUBLIC` vs `INTERFACE`): ABI-affecting flags or preprocessor macros (`_ITERATOR_DEBUG_LEVEL`, struct-packing macros, feature toggles) missing `PUBLIC`/`INTERFACE` propagation cause ODR and ABI mismatches across targets.
   - Supply exact CMake + compiler sanitizer commands covering AddressSanitizer + UndefinedBehaviorSanitizer (`-fsanitize=address,undefined -fno-omit-frame-pointer`) and ThreadSanitizer (`-fsanitize=thread`) for concurrent paths.
7. **Strict non-fabrication rule**:
   - NEVER invent, estimate, or report runtime ASan, UBSan, TSan, Valgrind, or test execution results that were not actually run in the current session or directly provided by the user.
   - Mark every unexecuted runtime, build, or sanitizer check explicitly as `NOT VERIFIED`.

## Required Output

Begin or conclude with a structured findings table using these exact columns:

| Check | Severity | Symbol/Location | Verdict | Sanitizer/Build Command |
| --- | --- | --- | --- | --- |

- `Severity`: `CRITICAL`, `HIGH`, `MEDIUM`, `LOW`, or `INFO`.
- `Verdict`: `FAIL`, `PASS`, or `NOT VERIFIED`.
- Below the table, give:
  1. Concrete remediation per `FAIL` row (showing the fixed C++ or C ABI signature/lifetime pattern).
  2. Explicit `NOT VERIFIED` scope listing every unexecuted build, sanitizer (`ASan`/`UBSan`/`TSan`), and ABI runtime test.
