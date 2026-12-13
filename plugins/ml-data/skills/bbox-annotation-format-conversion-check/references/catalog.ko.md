---
summary: "COCO, YOLO, Pascal VOC 간 객체 탐지 바운딩 박스 라벨을 좌표 밀림 없이 변환하고, 경계 검증·1픽셀 이내 왕복 검증·클래스 매핑·샘플 오버레이까지 확인합니다."
use-when: "COCO, YOLO, Pascal VOC 형식으로 탐지 라벨을 변환하거나 학습기에 불러올 때, 변환 후 박스가 밀려 보일 때 사용하세요."
not-for: "텍스트·채팅 학습 데이터 검증(training-data-format-contract-check)이나 탐지 모델 학습·성능 평가에는 맞지 않습니다."
sample-prompts:
  - "COCO JSON 라벨을 YOLO txt로 변환했는데 바운딩 박스가 한쪽으로 밀렸습니다. 좌표를 다시 검증해 주세요."
  - "Pascal VOC XML 어노테이션을 COCO 형식으로 변환하고 샘플 이미지에 오버레이를 그려 확인해 주세요."
---

# Bbox Annotation Format Conversion Check (KO catalog metadata)
