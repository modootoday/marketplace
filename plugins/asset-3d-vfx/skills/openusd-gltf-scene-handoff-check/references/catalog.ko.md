---
summary: "Blender, Unreal Engine, WebGPU/Bevy 간 OpenUSD(.usda/.usdc/.usdz) 및 glTF/GLB(2.0) 씬 핸드오프 시 단위(metersPerUnit), 축(upAxis), 텍스처 색공간, 경로 이식성, 검증기 실행 여부를 점검합니다."
use-when: "DCC 툴과 엔진 간 3D 씬 내보내기 보고서나 USD/glTF 핸드오프 설정의 스케일, 축, PBR 텍스처 색공간, 절대 경로 문제를 검수할 때 사용하세요."
not-for: "3D 모델링·셰이더 직접 제작, 에셋 리깅, 미실행 검증기 통과 판정을 대신하는 용도에는 맞지 않습니다."
sample-prompts:
  - "Blender에서 Unreal을 거쳐 glTF로 넘긴 씬에서 metersPerUnit=0.01, upAxis=Z, 노멀맵 sRGB 태그와 절대 경로 문제를 핸드오프 표로 검수해 줘"
  - "USDZ와 GLB 내보내기 보고서에서 usdchecker와 gltf-transform validate 미실행 항목을 구분해 핸드오프 차단 이슈를 정리해 줘"
---

# OpenUSD glTF Scene Handoff Check (KO catalog metadata)
