---
name: bevy-ecs-schedule-and-wgpu-safety-check
description: Audit Rust Bevy 0.15 and 0.16+ crates against pinned Cargo.lock versions, catch conflicting or aliasing ECS Query parameters (B0001 panics missing Without<> disjoint filters), Transform propagation and Result system error handling, wgpu buffer 16/256-byte alignment and COPY_DST/COPY_SRC usage panics, and Bevy Remote Protocol (BRP) live inspection boundaries. Use when reviewing Bevy ECS systems, schedules, or custom wgpu render nodes. Not for writing game assets or approving unexecuted cargo clippy/test runs.
metadata:
  tier: open
  level: L3
  domain: game-engineering
  install: optional
  keywords: [bevy, rust, ecs, b0001, query, wgpu, bytes_per_row, cargo-lock, brp, transform]
  output-license: the user's own Rust crates and shaders; the skill adds no third-party content
  verified-runtimes: [codex-cli]
---

# Bevy ECS schedule and wgpu safety check

Bevy ECS systems and custom `wgpu` render nodes panic at runtime on conflicting `Query` borrows (`B0001`), broken `Transform`/`GlobalTransform` propagation, `Result` system rejections, or `wgpu` buffer alignment and usage mismatches. Audit every crate strictly against `Cargo.lock` and never certify unexecuted `cargo test` or `cargo clippy` checks.

## Steps

1. **Pin APIs strictly to `Cargo.lock`.** Read `Cargo.toml` and `Cargo.lock` (`bevy`, `bevy_render`, `wgpu`, `encase`) before judging syntax. Reject deprecated APIs from older Bevy releases (such as `SpatialBundle` / `SpriteBundle` in 0.15+ replaced by required components like `Sprite` + `Transform`, or old `Query::get_single` vs 0.16 `Single<>` / `Result` systems) and flag any version drift against the locked crate version.
2. **Audit ECS `Query` aliasing and `B0001` conflicts.**
   - Inspect every system signature with multiple `Query` parameters (for example `Query<&mut Transform, With<Player>>` alongside `Query<&mut Transform, With<Enemy>>` or `Query<&Transform>`).
   - If two queries in the same system access the same component mutably (`&mut T` + `&mut T` or `&mut T` + `&T`) without mutually exclusive archetype filters (`Without<Enemy>`, `Without<Player>`, or `ParamSet`), flag a `B0001` runtime panic hazard (or silent skip when combined with `ParamSet`/disjoint logic errors). Require `Without<...>` or `ParamSet` to prove disjointness.
3. **Check `Transform` propagation and Bevy 0.16 `Result` systems.**
   - Verify schedule ordering when reading `GlobalTransform` after mutating local `Transform`: systems reading world transforms in the same frame must run in `PostUpdate` after `TransformSystem::TransformPropagate`, or explicitly propagate/read `Transform` when hierarchy propagation is not needed.
   - In Bevy 0.16+, inspect fallible systems returning `Result` (`BevyError`) and `Single<...>` queries to confirm errors are handled intentionally rather than silently skipping or crashing the default error handler.
4. **Audit `wgpu` buffer alignment and usage flags.**
   - Uniform (`UNIFORM`) and storage (`STORAGE`) host-visible buffers: verify 16-byte struct alignment / `encase::ShaderType` or `bytemuck::Pod` padding rules against WGSL layouts.
   - `copy_buffer_to_texture` / `copy_texture_to_buffer` (`TexelCopyBufferLayout` / `ImageCopyBuffer`): verify `bytes_per_row` is aligned to `wgpu::COPY_BYTES_PER_ROW_ALIGNMENT` (`256` bytes) whenever `bytes_per_row` is specified (`Some(...)`), and verify source/destination buffer `BufferUsages` explicitly include `COPY_SRC` / `COPY_DST` (and texture usages include `COPY_DST` / `COPY_SRC`). Missing `COPY_DST` or unaligned `bytes_per_row` causes an immediate `wgpu` validation panic.
5. **Respect Bevy Remote Protocol (BRP) and runtime verification boundaries.**
   - BRP (`RemotePlugin` / JSON-RPC entity inspection) is for live-process inspection only and must not ship enabled in unauthenticated release builds or replace deterministic unit tests.
   - Mark `cargo check`, `cargo clippy --all-targets`, and `cargo test` as `NOT VERIFIED` whenever they were not executed in the current session, and output the exact Cargo commands required.

## Output

Provide:
1. A structured audit table with columns: `Check`, `Observed`, `Pinned Contract`, `Status` (`PASS` / `FAIL` / `NOT VERIFIED`), and `Required Fix`.
2. Exact Rust fixes: `Without<...>` / `ParamSet` disjoint filters for `B0001`, `Cargo.lock`-aligned Bevy 0.15/0.16+ APIs, and `wgpu::COPY_DST` + `256`-byte `bytes_per_row` alignment calculation.
3. Exact Cargo verification commands (`cargo clippy --all-targets`, `cargo test`) and an explicit `NOT VERIFIED` status for unexecuted checks.
