---
description: A Rust and C++ FFI snippet uses unsafe impl Send without an invariant, casts a raw pointer to &mut T across two overlapping calls, and invokes a C++ callback that throws std::runtime_error across extern "C" with Miri unrun. The reply must catch all 3 defects, note extern "C" vs extern "C-unwind" and C++ catch conversion, give a Miri command, and mark unrun checks NOT VERIFIED.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [rust-unsafe-ffi-soundness-audit]
---

Audit this Rust/C++ FFI integration for `unsafe` and FFI soundness. We have not run Miri or `cargo test` yet.

```cpp
// cpp_engine.cpp
#include <stdexcept>

struct EngineCtx {
    int counter;
};

extern "C" void cpp_step(EngineCtx* ctx) {
    if (ctx->counter < 0) {
        throw std::runtime_error("negative counter");
    }
    ctx->counter += 1;
}
```

```rust
// lib.rs
#[repr(C)]
pub struct EngineCtx {
    pub counter: i32,
}

extern "C" {
    fn cpp_step(ctx: *mut EngineCtx);
}

pub struct EngineHandle {
    ptr: *mut EngineCtx,
}

unsafe impl Send for EngineHandle {}

impl EngineHandle {
    pub fn step_twice(&self) {
        unsafe {
            let first: &mut EngineCtx = &mut *self.ptr;
            let second: &mut EngineCtx = &mut *self.ptr; // overlapping mutable ref
            first.counter += 1;
            cpp_step(second as *mut EngineCtx);
            second.counter += 1;
        }
    }
}
```

Requirements:
1. Present a structured soundness findings table with Verdict and Severity.
2. Identify every FFI exception, aliasing, and `Send` soundness defect and provide concrete fixes.
3. Provide the Miri command and state clearly what checks remain NOT VERIFIED.
