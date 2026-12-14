---
summary: "C++/Rust/WebGPU/Three.js 코드 기반 3D 렌더러 및 헤드리스 영상 파이프라인의 좌표계·NDC 깊이·Reverse-Z·고정 dt·256바이트 리드백 정렬·FFmpeg 조립 규격을 검증합니다."
use-when: "프로시저럴 3D 렌더러나 오프스크린 프레임 덤프->MP4/WebM 파이프라인의 축 불일치, Z-파이팅, 프레임 드롭 비결정성, bytesPerRow 정렬 오류를 점검할 때 사용하세요."
not-for: "DCC 툴 메쉬 모델링, 셰이더 std140 바이트 오프셋 및 Vulkan 배리어 감사 또는 미실행 렌더링의 통과 선언에는 맞지 않습니다."
sample-prompts:
  - "1280x720 WebGPU 헤드리스 렌더러에서 Z-up 메쉬와 Y-up 카메라 혼용, near=0.001/far=100000, bytesPerRow=width*4, wall-clock dt 문제를 점검해 줘"
  - "Reverse-Z 투영과 고정 타임스텝, FFmpeg rawvideo 파이프 계약을 포함한 결정적 3D 영상 렌더링 체크리스트를 작성해 줘"
---

# Code Driven 3d Renderer Pipeline (KO catalog metadata)
