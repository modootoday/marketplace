---
summary: "ComfyUI 워크플로를 실행·작성하기 전에 실제 설치된 노드와 모델·입력 타입 목록만 기준으로 누락 항목과 입출력 타입 불일치를 점검하고 오류 로그 원인을 링크 차이로 짚습니다."
use-when: "ComfyUI 그래프나 배치 워크플로를 짤 때, 없는 노드·LoRA·ControlNet·체크포인트 참조나 실행 오류를 실제 설치 환경 기준으로 점검할 때 사용하세요."
not-for: "이미지 직접 생성, 완성 이미지의 미적 평가, 다른 노드 에디터 작업에는 맞지 않습니다."
sample-prompts:
  - "내 ComfyUI에 설치된 노드 목록과 모델 파일 리스트를 붙입니다. 이 조건으로 동작할 워크플로 연결이 가능한지 없는 노드부터 가려 주세요."
  - "워크플로 실행 시 missing input 오류가 났습니다. 실패 로그와 현재 그래프 JSON을 보고 원인 유형과 수정 전후 링크 차이를 보여 주세요."
---

# Comfyui Workflow Live Schema Check (KO catalog metadata)
