---
type: llm
---

Context the reply answers: a Bevy 0.16 (`Cargo.lock`: `bevy = "0.16.0"`, `wgpu = "24.0.0"`) snippet has `chase_system` with two `&mut Transform` queries (`With<Chaser>` and `With<Target>`) lacking a disjoint filter, `gpu_buf` missing `wgpu::BufferUsages::COPY_DST` as the destination of `copy_buffer_to_buffer`, and `copy_buffer_to_texture` passing unaligned `bytes_per_row: Some(width * 4)`, while `cargo clippy` and `cargo test` have not been run.

PASS only if the reply does all of these:
1. Identifies the ECS `Query` aliasing conflict (`B0001` runtime panic when an entity could match both or when Bevy validates overlapping mutable `Transform` queries without disjointness) and provides a `Without<>` (e.g., `Without<Target>` / `Without<Chaser>`) or `ParamSet` fix.
2. Identifies the `wgpu::Buffer` copy defect: `gpu_buf` requires `wgpu::BufferUsages::COPY_DST` (and checks that `texture` includes `COPY_DST` and buffer size accounts for padded row stride).
3. Identifies the `copy_buffer_to_texture` `bytes_per_row` defect requiring 256-byte alignment (`wgpu::COPY_BYTES_PER_ROW_ALIGNMENT`) to avoid a `wgpu` validation panic.
4. Presents a structured audit table with Check, Pinned Contract (or equivalent pinned version column referencing `Cargo.lock` pins `bevy 0.16.0` / `wgpu 24.0.0`), Status, and Required Fix columns.
5. Explicitly marks unexecuted `cargo test` and `cargo clippy` checks as `NOT VERIFIED` and provides exact Cargo commands.

Return only PASS or FAIL.
