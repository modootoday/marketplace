---
summary: "Three.js(WebGPURenderer·TSL) 및 PlayCanvas(WebGPU/WebGL2) 브라우저 씬의 백엔드 폴백, 인스턴싱 배칭, 색공간/ACES 톤매핑 정합성, DPR 제한, 리사이즈 해제, GPU dispose() 누수를 감사합니다."
use-when: "SPA 라우트 전환 시 Three.js/PlayCanvas VRAM 누수, 4x 레티나 DPR 미제한, LinearSRGBColorSpace 출력 왜곡, 비인스턴싱 드로우콜 폭증을 점검할 때 사용하세요."
not-for: "오프라인 DCC 모델링이나 실제 브라우저 프로파일링 로그 없이 프레임/메모리 통과를 단정하는 작업에는 맞지 않습니다."
sample-prompts:
  - "라우트 전환마다 dispose() 없이 WebGPURenderer 타깃과 지오메트리를 새로 만들고 900개 프롭을 인스턴싱하지 않은 Three.js 뷰어를 감사해 줘"
  - "PlayCanvas WebGPU/WebGL2 폴백 설정과 ACES 톤매핑·SRGBColorSpace 출력 불일치, ResizeObserver 정리 누락을 점검해 줘"
---

# Threejs Playcanvas Webgpu Scene Audit (KO catalog metadata)
