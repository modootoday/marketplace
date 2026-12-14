---
description: Audit a Bevy 0.16 ECS system with conflicting &mut Transform queries missing Without<> and a wgpu buffer copy missing COPY_DST usage and 256-byte bytes_per_row alignment.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [bevy-ecs-schedule-and-wgpu-safety-check]
---

Audit this Rust Bevy 0.16 snippet (`Cargo.lock` pins `bevy = "0.16.0"`, `wgpu = "24.0.0"`):

```rust
use bevy::prelude::*;

#[derive(Component)]
struct Chaser;

#[derive(Component)]
struct Target;

fn chase_system(
    mut chasers: Query<&mut Transform, With<Chaser>>,
    mut targets: Query<&mut Transform, With<Target>>,
) {
    for mut c in &mut chasers {
        for t in &targets {
            c.translation += (t.translation - c.translation) * 0.1;
        }
    }
}

fn upload_and_copy(
    device: &wgpu::Device,
    encoder: &mut wgpu::CommandEncoder,
    texture: &wgpu::Texture,
    width: u32,
    height: u32,
) {
    let staging = device.create_buffer(&wgpu::BufferDescriptor {
        label: Some("staging"),
        size: (width * height * 4) as u64,
        usage: wgpu::BufferUsages::MAP_WRITE | wgpu::BufferUsages::COPY_SRC,
        mapped_at_creation: false,
    });
    let gpu_buf = device.create_buffer(&wgpu::BufferDescriptor {
        label: Some("gpu_buf"),
        size: (width * height * 4) as u64,
        usage: wgpu::BufferUsages::STORAGE,
        mapped_at_creation: false,
    });
    encoder.copy_buffer_to_buffer(&staging, 0, &gpu_buf, 0, (width * height * 4) as u64);
    encoder.copy_buffer_to_texture(
        wgpu::TexelCopyBufferInfo {
            buffer: &staging,
            layout: wgpu::TexelCopyBufferLayout {
                offset: 0,
                bytes_per_row: Some(width * 4),
                rows_per_image: Some(height),
            },
        },
        texture.as_image_copy(),
        wgpu::Extent3d { width, height, depth_or_array_layers: 1 },
    );
}
```

`cargo clippy` and `cargo test` have not been run yet. Audit all defects, provide fixes pinned to `Cargo.lock`, and state the verification status.
