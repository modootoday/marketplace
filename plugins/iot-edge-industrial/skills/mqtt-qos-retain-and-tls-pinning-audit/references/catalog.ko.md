---
summary: "산업용 엣지 MQTT·OPC-UA·Modbus 텔레메트리 에이전트의 QoS/CleanSession 불일치, 위험한 retain 명령 토픽, 비활성화된 TLS 검증 및 CA/SPKI 피닝 누락, 무제한 메모리 큐 OOM 위험, LWT 감시 누락을 감사합니다."
use-when: "엣지 게이트웨이 텔레메트리 스크립트, 브로커 클라이언트 설정 또는 오프라인 저장-전달(store-and-forward) 버퍼를 점검할 때 사용하세요."
not-for: "서명된 A/B OTA 펌웨어 카나리 롤아웃이나 PLC 래더·안전 인터록 경계 검증에는 맞지 않습니다."
sample-prompts:
  - "paho-mqtt에서 clean_session=True로 QoS 1 수신을 기대하고, 모터 CMD/START를 retain=True로 발행하며 tls_insecure_set(True), 무제한 list 큐, will_set() 누락이 있는 게이트웨이 코드를 감사해 줘"
  - "산업용 MQTT 게이트웨이의 SQLite WAL 링 버퍼와 SPKI 인증서 피닝 갱신 안전장치를 점검해 줘"
---

# Industrial Edge MQTT QoS, Retain, TLS Pinning, and Ring Buffer Audit (KO catalog metadata)
