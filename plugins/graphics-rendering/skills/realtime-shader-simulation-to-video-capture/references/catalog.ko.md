---
summary: "GLSL·WGSL 유체·파티클·SDF 실시간 셰이더 시뮬레이션을 오프스크린 결정적 비디오로 캡처할 때 u_time 프레임 분리, RGBA16F 정밀도, 선형->sRGB 단일 인코딩, 256바이트 정렬 PBO/WebGPU 리드백 및 FFmpeg rawvideo 파이프를 검증합니다."
use-when: "Playwright나 헤드리스 GPU 환경에서 셰이더 시뮬레이션의 MediaRecorder 프레임 드롭, RGBA8 속도 클램핑, 이중 감마, bytesPerRow 정렬 오류를 감사·수정할 때 사용하세요."
not-for: "정적 Vulkan/wgpu API 동기화 리뷰(gpu-shader-layout-and-sync-audit)나 일반 메시 LOD 점검(gaussian-splatting-and-mesh-lod-budget-check)에는 맞지 않습니다."
sample-prompts:
  - "60fps 1080p WGSL 유체 시뮬레이션 캡처에서 performance.now() 프레임 드롭, RGBA8 속도 클램핑, 이중 감마 인코딩을 점검해 줘"
  - "WebGPU copyTextureToBuffer 256바이트 bytesPerRow 패딩 제거와 FFmpeg rawvideo 파이프 구성을 감사해 줘"
---

# Realtime Shader Simulation to Video Capture (KO catalog metadata)
