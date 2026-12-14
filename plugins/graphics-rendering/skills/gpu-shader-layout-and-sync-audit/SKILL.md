---
name: gpu-shader-layout-and-sync-audit
description: Audit WGSL, GLSL, and HLSL uniform/storage buffer layouts against C++/Rust host structs and inspect Vulkan/WebGPU pipeline barriers, stage/access masks, image layout transitions, RenderPass hazards, and device-lost risks. Use when checking shader struct offsets, std140/std430/WGSL alignment, synchronization barriers, or GPU validation diagnostics. Not for authoring creative shader aesthetics, asset modeling, or claiming runtime GPU passes without observed validation output.
metadata:
  tier: open
  level: L3
  domain: graphics-rendering
  install: optional
  keywords: [wgsl, glsl, hlsl, std140, std430, uniform buffer, vulkan barrier, webgpu, image layout, vk_error_device_lost, validation layers]
  output-license: the user's own shader, host struct, and pipeline audit artifacts; the skill adds no third-party content
  verified-runtimes: [codex-cli]
---

# GPU shader layout and sync audit

Silent memory corruption, wrong stride reads, and GPU hangs rarely look like syntax errors. Audit host-to-shader byte offsets and pass-to-pass synchronization mechanically, and mark any GPU run or capture that was not actually executed as `NOT VERIFIED`.

## 1. Host-to-shader buffer alignment rules

Compute exact byte offsets on both the host CPU struct (C++ or Rust `#[repr(C)]`) and the target shader address space (`std140`, `std430`, WGSL `uniform`/`storage`, or HLSL `cbuffer`). Never eyeball `vec3` or array strides.

- **GLSL `std140` (uniform blocks)**:
  - `float` / `int` / `uint` / `bool`: align 4, size 4.
  - `vec2`: align 8, size 8.
  - `vec3` and `vec4`: align 16 (`4N`), size 12 for `vec3` (16 for `vec4`). A scalar `float` immediately following `vec3` may pack at `+12` inside `std140` ONLY if the host struct matches, whereas a C++ `glm::vec3` (`alignof=4`, `sizeof=12`) following a `float` sits at `+4` on the host while `std140` places `vec3` at `+16`.
  - Arrays in `std140`: every element stride is rounded up to a multiple of `16` bytes (`vec4` alignment), so `float arr[4]` takes `64` bytes, not `16`.
  - Structs and `mat3`: struct base alignment and total size round up to a multiple of `16`; `mat3` is 3 columns of `vec3` (`48` bytes total, `16` bytes per column).
- **GLSL `std430` (storage blocks / SSBO)**:
  - Array stride equals the element's natural base alignment (`4` for `float[]`, `8` for `vec2[]`), while `vec3` retains `16`-byte alignment (`12`-byte size) and `mat3` remains `48` bytes.
- **WGSL (`uniform` and `storage` address spaces)**:
  - `vec3<f32>` has `AlignOf = 16`, `SizeOf = 12`; `mat3x3<f32>` has `AlignOf = 16`, `SizeOf = 48`.
  - In `uniform` address space, array element stride and member offsets after a nested struct follow a `16`-byte alignment constraint unless an explicit `@align(16)` / `vec4` wrapper or `storage` address space is used.
- **HLSL `cbuffer`**:
  - Fields pack into `16`-byte float4 registers and cannot cross a `16`-byte register boundary; a field that would straddle a boundary jumps to the start of the next `16`-byte register.
- **Host layout verification**:
  - Require explicit padding fields (`float _pad0;`), `alignas(16)` in C++, or `#[repr(C)]` + `#[repr(align(16))]` (or `encase` / `crevice`) in Rust, backed by compile-time `static_assert(offsetof(...))` / `sizeof` checks.

## 2. Vulkan and WebGPU synchronization audit

Inspect every producer-consumer edge across queues, command buffers, render passes, and compute dispatches:

- **Vulkan pipeline barriers (`vkCmdPipelineBarrier` / `vkCmdPipelineBarrier2`)**:
  - Verify `srcStageMask` covers the producing stage (for example `VK_PIPELINE_STAGE_COMPUTE_SHADER_BIT` or `VK_PIPELINE_STAGE_COLOR_ATTACHMENT_OUTPUT_BIT` or `VK_PIPELINE_STAGE_TRANSFER_BIT`) and `dstStageMask` covers the consuming stage (for example `VK_PIPELINE_STAGE_FRAGMENT_SHADER_BIT` or `VK_PIPELINE_STAGE_VERTEX_INPUT_BIT`).
  - Verify `srcAccessMask` -> `dstAccessMask` forms an explicit execution and memory dependency (such as `VK_ACCESS_SHADER_WRITE_BIT` -> `VK_ACCESS_SHADER_READ_BIT`, `VK_ACCESS_COLOR_ATTACHMENT_WRITE_BIT` -> `VK_ACCESS_SHADER_READ_BIT`, or `VK_ACCESS_TRANSFER_WRITE_BIT` -> `VK_ACCESS_UNIFORM_READ_BIT`). Execution barriers without memory access scopes do not make writes visible across caches.
- **Image layout transitions (`VkImageMemoryBarrier` / `VkImageMemoryBarrier2`)**:
  - Check `oldLayout` -> `newLayout` along the full frame lifecycle, such as `VK_IMAGE_LAYOUT_UNDEFINED` -> `VK_IMAGE_LAYOUT_COLOR_ATTACHMENT_OPTIMAL` -> `VK_IMAGE_LAYOUT_SHADER_READ_ONLY_OPTIMAL` -> `VK_IMAGE_LAYOUT_PRESENT_SRC_KHR`, or `VK_IMAGE_LAYOUT_UNDEFINED` -> `VK_IMAGE_LAYOUT_GENERAL` (compute storage image write) -> `VK_IMAGE_LAYOUT_SHADER_READ_ONLY_OPTIMAL` (fragment sample).
  - Always flag a missing `VK_IMAGE_LAYOUT_GENERAL` -> `VK_IMAGE_LAYOUT_SHADER_READ_ONLY_OPTIMAL` `VkImageMemoryBarrier` layout transition before a fragment `sampler2D` / `COMBINED_IMAGE_SAMPLER` pass samples a compute-written image as a **mandatory `FAIL` defect** (never present keeping `GENERAL` or omitting the transition to `SHADER_READ_ONLY_OPTIMAL` as optional). Also flag `vkUpdateDescriptorSets` mutating descriptors still bound to in-flight command buffers.
  - Never use `VK_IMAGE_LAYOUT_UNDEFINED` as `oldLayout` when existing image contents must be preserved.
- **RenderPass and `VK_ERROR_DEVICE_LOST` hazards**:
  - Check `VkSubpassDependency` vs inter-pass barriers, `VK_ATTACHMENT_LOAD_OP_LOAD` combined with an `UNDEFINED` `initialLayout`, and descriptor updates (`vkUpdateDescriptorSets`) mutating sets still referenced by in-flight command buffers (requires per-frame descriptor sets or `VK_DESCRIPTOR_BINDING_UPDATE_AFTER_BIND_BIT`).
  - Flag potential `VK_ERROR_DEVICE_LOST` / TDR triggers: missing fence/semaphore waits before destroying buffers/images, uninitialized descriptor bindings, out-of-bounds storage indexing without `robustBufferAccess`, or unbounded shader loops.
- **WebGPU synchronization boundaries**:
  - WebGPU inserts implicit barriers between compute and render passes on a command encoder, so inspect pass splits, `TextureUsage` flags (`STORAGE_BINDING`, `RENDER_ATTACHMENT`, `TEXTURE_BINDING`, `COPY_SRC`), and same-pass aliasing (binding the same texture subresource as both writable attachment/storage and sampled texture in one pass is invalid).

## 3. Validation layers and compiler checks

List the concrete static and runtime verification commands needed to prove the fix:

- **Vulkan**: run with `VK_LAYER_KHRONOS_validation` enabled plus Synchronization Validation (`VK_VALIDATION_FEATURE_ENABLE_SYNCHRONIZATION_VALIDATION_EXT` / `vkconfig`) and Best Practices checks.
- **Shaders**: compile and validate offline with `glslangValidator` (`-V` for SPIR-V), `spirv-val`, `naga` (Rust/wgpu WGSL), `tint` (Dawn WGSL), or `dxc` (HLSL).

## 4. Output contract

Deliver four sections in order:

1. **Alignment offset table**:
   Preserve the exact column headers literally (`| Field | Host Type & Size | Host Byte Offset | Shader Byte Offset | Padding Delta | Verdict |`) — never rename `Padding Delta`.
   Include total host struct byte size vs shader block byte size row, concrete struct/shader fixes, and compile-time `offsetof`/`sizeof` assertions.
2. **Sync barrier and hazard table**:
   `| Pass / Transition | Resource | Src Stage & Access | Dst Stage & Access | Layout Transition | Hazard / Verdict |`
   Provide concrete barrier/dependency code or WebGPU pass-split fixes for every `FAIL`.
3. **Validation commands**: exact `VK_LAYER_KHRONOS_validation` and `glslangValidator` / `naga` / `tint` / `spirv-val` commands to execute.
4. **Verification status (`NOT VERIFIED`)**: explicitly mark live GPU validation, shader compilation, and frame captures (RenderDoc / Nsight / PIX) as `NOT VERIFIED` whenever actual command output or capture logs were not supplied in the prompt. Never claim runtime correctness from static inspection alone.

Neighbor: for coordinate conventions, projection matrices, fixed timesteps, offscreen readback alignment, and FFmpeg video assembly, use `code-driven-3d-renderer-pipeline`.
