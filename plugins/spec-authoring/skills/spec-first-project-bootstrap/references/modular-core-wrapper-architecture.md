# Modular Core + Thin Wrapper Architecture

Universal architecture playbook for Gate 0 bootstrapping. Default to a pure domain core with thin interface wrappers, keeping dependencies unidirectional and splitting physical packages only when measurable boundaries justify it.

## 1. Unidirectional Layering DAG

Every dependency points strictly downward: `composition -> adaptive -> framework -> core`. Cycles are forbidden.

| Layer | Responsibility | Allowed Dependencies | Forbidden |
| --- | --- | --- | --- |
| `core` | Contracts, value objects, pure algorithms, headless state machines, port interfaces | Language stdlib, zero-dep contracts | Provider SDKs, UI renderers, runtime globals/env, brand defaults, I/O |
| `framework` | Orchestration, lifecycle, strategy dispatch, capability negotiation | `core` | Concrete vendor SDKs, deployable routing, static brand copy |
| `adaptive` | Runtime/provider/renderer adapters, hexagonal port implementations, conditional exports | `framework`, `core` | App policy, cross-adapter coupling |
| `composition` | Deployables, CLI binaries, HTTP/RPC servers, app policy, copy, routes, wiring | `adaptive`, `framework`, `core` | Duplicated domain logic or bypassed port boundaries |

Abstract only **real** variation points (2+ implementations, platform/FFI boundary, or injected test port). Avoid speculative abstractions with a single caller.

## 2. Bounded-Context Layout & Zero-Umbrella Rule

- **One file, one responsibility.** Organize directories by bounded domain context, never by technical kind (avoid flat `controllers/`, `models/`, `helpers/` dumps).
- **Banned directory names in production**: `utils/`, `helpers/`, `common/`, `misc/`, and bag-of-`lib` folders. A single-context helper belongs inside that context.
- **Minimal entry root**: Source roots hold entry wiring only. Expose one public surface per context (`index.ts`, `mod.rs`, or module interface file); callers import through that surface, never reaching into private siblings.
- **Co-location**: Keep styles, schemas, and unit tests beside or mirroring the context they belong to. Keep test fixtures/harnesses out of production bundles.
- **Single owner per shared concern**: Registries, schemas, and budgets have one canonical owner. Derive downstream copies via CI-checked codegen, runtime/build read, or parity test.
- **No re-export-only umbrella packages**: Ban `*-umbrella`, `*-facade`, and `*-aggregator` packages whose only body is `export *` with zero own logic. Composition logic and single-package subpath exports are allowed.
- **Refactors stay isolated**: Move/split refactors are byte-identical and committed separately from behavioral changes.

## 3. Subpath Export vs Separate Package Decision Tree

Default to a **subpath export inside the existing package**. Split into a separate package only when at least one hard boundary exists:

| Condition | Result |
| --- | --- |
| Incompatible runtime peer dependencies (e.g. browser vs native vs edge runtime) | Separate package |
| Independently published artifact with its own release cadence or license | Separate package |
| Zero-dependency wire contract shared across repos/languages | Separate package |
| Plugin SDK requiring caller-injected implementation | Separate package |
| Breaks a dependency cycle that cannot be solved via layering | Separate package |
| Atomic deletion unit (experimental `poc` removed cleanly as one folder) | Separate package |
| None of the above | **Subpath export** |

### Subpath Taxonomy

- `./` and `./factory` — runtime-agnostic domain core and factories (no platform imports).
- Named runtime subpaths — `./node`, `./bun`, `./web`, `./edge`, `./native` (with optional peer deps).
- Named framework subpaths — `./react`, `./vue`, `./cli` (never vague `./ui` or `./bundler`).
- Consolidation trigger: if a split reason disappears and consumers drop to `<= 3`, merge back into a subpath export.

### Repository & Release Boundaries

- Keep strongly connected components (SCCs) inside one repository; never split mutual dependencies across repos.
- Avoid micro-package repositories. Use fixed versioning inside a tightly coupled family and independent SemVer across unrelated islands.
- Verify published packages with an isolated tarball install test; include package-local `README.md` and `description` in the published file list.

## 4. Native Core + Thin Wrapper Profiles

When performance, sandboxing, or portability favors a native core wrapped by high-level hosts, keep **all** domain rules, validation, and state transitions inside the core. Wrappers own only argument parsing, transport serialization, host I/O, and error presentation.

### C++20 Modules / PIMPL Boundary

- Isolate internal types behind C++20 module interface partitions or PIMPL headers so ABI layout changes do not leak to consumers.
- Export a narrow, versioned `extern "C"` boundary (opaque handles, explicit create/destroy pairs, caller-owned or documented allocator ownership, explicit status codes — no C++ exceptions or STL types crossing the boundary).
- Control symbol visibility (`hidden` by default; explicit export macros) and define CMake target visibility (`PRIVATE` vs `INTERFACE` vs `PUBLIC`) strictly.
- Deep audit handoff: run `cpp-lifetime-ub-and-abi-audit` from `systems-programming` once source files exist.

### Rust Cargo Workspace Boundary

- Structure as a Cargo workspace with domain crates keeping internals `pub(crate)` and exposing minimal typed facades.
- Keep `unsafe` quarantined inside a dedicated FFI/low-level module with a `// SAFETY:` invariant on every block.
- Choose `extern "C"` (catch panics before crossing) vs `extern "C-unwind"` explicitly; uphold `Send`/`Sync` soundness and `&mut` aliasing rules across host calls; verify unsafe invariants with Miri where supported.
- Deep audit handoff: run `rust-unsafe-ffi-soundness-audit` from `systems-programming` once source files exist.

### Sandboxed Lua / Luau Host Contract

- Treat scripts as untrusted or semi-trusted policy modules executing inside a bounded host sandbox (allow-listed standard library, memory/instruction budgets, deterministic time/RNG ports injected from core).
- Enforce explicit host-script contract: 1-based dense sequences vs sparse tables, explicit error returns, clean C-API stack balance and GC pinning across yields, deterministic hot-reload teardown, and strict typing (for example `--!strict` in Luau).
- Deep audit handoff: run `lua-luau-runtime-and-hotreload-safety` from `systems-programming` once source files exist.

### Thin Wrapper Boundary (CLI / HTTP / SDK / FFI)

| Wrapper Responsibility | Belongs in Wrapper | Belongs in Core |
| --- | --- | --- |
| Argument parsing, env loading, config file discovery | O | X |
| Exit codes, JSON/table/human formatting, local TZ display | O | X |
| Domain validation, invariants, state transitions | X | O |
| Protocol/storage serialization codecs (pure functions) | X | O |
| Transport retries, OS signals, sockets, filesystem handles | O (via port impl) | X (port interface only) |
| Error classification (domain error code vs user message) | Formatting only | Error code + structured cause |

## 5. 4-Value Module Lifecycle

| Lifecycle | Meaning | Default Build/Fan-Out | New Incoming Deps | Notes |
| --- | --- | --- | --- | --- |
| `active` (default) | Supported production unit | O | O | Standard checks and tests apply |
| `catalog` | Private consumer-0 pre-built asset | X (excluded) | Requires promotion to `active` in same PR | Must stay private; ineligible for deployables/CLIs |
| `poc` | Time-boxed proof of concept | Optional / isolated | Discouraged | Requires linked plan with explicit deletion condition |
| `deprecated` | Scheduled for removal | O (until removed) | **X** (blocked) | Carries replacement pointer and removal target |

Transitioning `active -> catalog` requires owner approval plus a codebase grep covering string and dynamic imports.
