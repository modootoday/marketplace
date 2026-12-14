# systems-programming

## What it does

Audit C++17/20/23 lifetime, UB, ABI, and sanitizer gates, Rust unsafe and C++ FFI soundness, and Lua/Luau C-API stack, sparse-table, and hot-reload safety.

## Runtime support

| Runtime | Supported | Measured on |
| --- | --- | --- |
| Claude Code | untested | - |
| Codex CLI | yes | 0.173.0 (`gpt-6.2-sol`), 20261214 (see Verify) |
| Grok CLI | untested | - |
| Gemini CLI | untested | - |

Requirements: Nothing is required to load the plugin. Running recommended checks requires the user's own toolchain (such as CMake, Clang/GCC/MSVC with sanitizers, Cargo/Miri, or Lua/Luau).

## Install

Claude Code:

```
claude plugin marketplace add modootoday/marketplace
claude plugin install systems-programming@modootoday
```

Codex CLI:

```
codex plugin marketplace add https://github.com/modootoday/marketplace
codex plugin add systems-programming@modootoday
```

## What it registers

| Kind | Name | Covers |
| --- | --- | --- |
| skill | `cpp-lifetime-ub-and-abi-audit` | modern C++17/20/23 RAII lifetime, use-after-free, iterator invalidation, strict-aliasing and signed-overflow UB, ABI boundaries, CMake visibility, and ASan/UBSan/TSan gates |
| skill | `rust-unsafe-ffi-soundness-audit` | Rust `unsafe` SAFETY invariant proofs, `cxx`/`bindgen`/`mlua` FFI ownership and lifetime contracts, C++ exception boundaries, `Send`/`Sync`, `&mut` aliasing, and Miri/`cargo test` checks |
| skill | `lua-luau-runtime-and-hotreload-safety` | Lua 5.1/5.4/LuaJIT and Luau 1-based indexing, `#t` on sparse tables, C-API stack discipline and GC pinning, hot-reload state isolation, and Luau `--!strict` metatable pitfalls |

## Failure mode

None. This plugin registers no hooks and runs no commands of its own. It cannot block, slow
or interrupt anything.

## Configuration and how to disable

No configuration. Disable it the way your runtime disables plugins.

## Data written

None by the plugin. A skill that produces files writes them only where the user asks.

## Verify

Ask for something the plugin covers:

```
Audit this C++20 plugin header that returns a std::string_view from a local std::string, pushes into a std::vector while holding an element reference, and passes std::string across extern "C". No sanitizers have been run yet.
```

The plugin ships an eval suite (`codex-plugin-eval.mjs plugins/systems-programming`). Measured
20261214 on `codex-cli 0.173.0` (`gpt-6.2-sol` subject and judge, 3 votes); the score is the share
of runs that passed every grader, without the plugin and with it:

| Case | Skill | Without | With | Runs per arm |
| --- | --- | --- | --- | --- |
| `cpp-abi-lifetime-sanitizer-gate` | cpp-lifetime-ub-and-abi-audit | 0.00 | 1.00 | 2 per arm, Codex, gpt-6.2-sol / gpt-6.2-sol, 3 votes, 20261214; skill fired 2/2 |
| `rust-cpp-ffi-exception-and-aliasing` | rust-unsafe-ffi-soundness-audit | 0.00 | 1.00 | 2 per arm, Codex, gpt-6.2-sol / gpt-6.2-sol, 3 votes, 20261214; skill fired 2/2 |
| `lua-sparse-table-cstack-and-hotreload` | lua-luau-runtime-and-hotreload-safety | 0.00 | 1.00 | 2 per arm, Codex, gpt-6.2-sol / gpt-6.2-sol, 3 votes, 20261214; skill fired 2/2 |

## License

MIT
