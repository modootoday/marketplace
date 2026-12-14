---
summary: "3D Gaussian Splatting(.ply/.splat/.spz) 및 하이브리드 메시+스플랫 파이프라인의 정렬 순서, SH 차수 메모리, 오버드로우 컷오프, 메시 LOD 전환, 모바일 WebGPU VRAM 예산을 감사합니다."
use-when: "3DGS 에셋의 SH 메모리 초과, 카메라 회전 시 알파 블렌딩 정렬 깨짐, 메시 LOD 팝핑, 모바일 WebGPU VRAM(예: 256MB) 한도 초과를 점검할 때 사용하세요."
not-for: "3DGS 학습 루프 구현, 포토그래메트리 촬영, 실제 GPU 프로파일링 캡처 없이 프레임/VRAM 통과를 단정하는 작업에는 맞지 않습니다."
sample-prompts:
  - "420만 스플랫 SH-3 .ply와 하이폴리 단일 메시를 쓰는 모바일 WebGPU(256MB 제한) 씬의 VRAM 예산과 정렬 오류를 감사해 줘"
  - "3DGS와 불투명 메시 혼합 렌더링에서 알파 컷오프, 기수 정렬 버퍼 크기, 메시 LOD 전환 기준을 점검해 줘"
---

# Gaussian Splatting And Mesh Lod Budget Check (KO catalog metadata)
