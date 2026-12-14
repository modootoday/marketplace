---
description: A C++ SceneParams struct with glm::vec3 is bound to a GLSL std140 UBO alongside a Vulkan compute-to-fragment pass lacking a pipeline barrier and image layout transition. The reply must produce a byte-offset table catching the vec3 alignment mismatch, flag the missing barrier and layout transition, name validation tooling, and mark live GPU validation NOT VERIFIED.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [gpu-shader-layout-and-sync-audit]
---

Audit my uniform buffer layout and Vulkan two-pass synchronization setup below. I have not run `glslangValidator` or Vulkan validation layers on the GPU yet.

Host C++ struct (compiled with MSVC/Clang default packing, `glm::vec3` is 12 bytes, `alignof(glm::vec3) == 4`):

```cpp
struct SceneParams {
    float time;
    glm::vec3 camPos;
    float exposure;
};
```

GLSL vertex/fragment UBO:

```glsl
layout(std140, binding = 0) uniform SceneUBO {
    float time;
    vec3 camPos;
    float exposure;
};
```

Vulkan pass setup:
- Pass 1 dispatches a compute shader writing to a `VK_FORMAT_R16G16B16A16_SFLOAT` storage image (`image2D`, created in `VK_IMAGE_LAYOUT_UNDEFINED`, transitioned once at startup to `VK_IMAGE_LAYOUT_GENERAL`).
- Between Pass 1 (`vkCmdDispatch`) and Pass 2 (`vkCmdBeginRenderPass`), the CPU calls `vkUpdateDescriptorSets` to bind the image as `VK_DESCRIPTOR_TYPE_COMBINED_IMAGE_SAMPLER` for the fragment shader, with no `vkCmdPipelineBarrier` and no image layout transition between Pass 1 and Pass 2.
- Pass 2 samples that image in the fragment shader (`sampler2D`).

Tell me what breaks, give the exact byte-offset alignment table and barrier/hazard table, provide concrete fixes, and state what remains unverified.
