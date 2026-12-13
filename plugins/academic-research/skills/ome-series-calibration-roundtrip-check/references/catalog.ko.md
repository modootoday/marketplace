---
summary: "OME 현미경 이미지의 내보내기와 재가져오기 과정에서 픽셀은 같아도 물리량과 시리즈·IFD·ZCT 평면 매핑이 바뀌지 않았는지 비교합니다."
use-when: "픽셀 데이터는 그대로인데 축척, 시간 간격, 채널 정보나 ZCT 평면 순서가 달라졌을 때 사용하세요."
not-for: "생물학적 해석, OCR 정렬, 웹 이미지 리사이징, 스크린샷이나 DPI만으로 배율·보정치를 추정하는 작업에는 맞지 않습니다."
sample-prompts:
  - "OME-TIFF 내보내기 후 재로드했더니 픽셀 크기는 같은데 ZCT 평면 순서와 타임스탬프가 어긋났는지 봐 줘"
  - "변환 전후 OME 메타데이터에서 시리즈별 IFD 매핑과 물리적 픽셀 간격이 보존됐는지 대조해 줘"
---

# Ome Series Calibration Roundtrip Check (KO catalog metadata)
