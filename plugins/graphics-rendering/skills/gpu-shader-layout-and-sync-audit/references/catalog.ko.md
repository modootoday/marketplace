---
summary: "WGSL, GLSL, HLSL 버퍼의 호스트 구조체 바이트 정렬(std140/std430/WGSL)과 Vulkan/WebGPU 배리어·이미지 레이아웃 전환·DEVICE_LOST 위험을 감사합니다."
use-when: "C++/Rust 구조체와 셰이더 UBO/SSBO 오프셋 불일치, 누락된 파이프라인 배리어, 이미지 레이아웃 오류 또는 GPU 검증 계층 진단을 점검할 때 사용하세요."
not-for: "아트 셰이더 스타일링, 3D 에셋 제작 또는 실제 GPU 실행 로그 없이 런타임 통과를 단정하는 작업에는 맞지 않습니다."
sample-prompts:
  - "C++ SceneParams 구조체와 GLSL std140 UBO의 vec3 정렬 오차를 바이트 오프셋 표로 점검하고 Vulkan 컴퓨트->프래그먼트 배리어 누락을 찾아 줘"
  - "WGSL uniform 버퍼 16바이트 정렬 규칙 위반과 VK_ERROR_DEVICE_LOST 유발 동기화 위험을 감사해 줘"
---

# Gpu Shader Layout And Sync Audit (KO catalog metadata)
