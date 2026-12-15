---
summary: "베어메탈 C, Embedded Rust, FreeRTOS 펌웨어에서 ISR 공유 변수의 volatile/원자적 장벽 누락, ISR 내부 비안전 API 호출, DMA 버퍼의 32바이트 캐시라인 정렬 및 D-cache 무효화 누락, MMIO RMW 경합, SPSC 링버퍼 메모리 순서를 감사합니다."
use-when: "MCU 펌웨어, RTOS ISR 핸들러, DMA 드라이버, 주변장치 MMIO 레지스터 코드를 리뷰할 때 사용하세요."
not-for: "KiCad PCB 전원 레일 시퀀싱, BOM 라이프사이클 관리, 오실로스코프 실측 벤치 승인 용도에는 맞지 않습니다."
sample-prompts:
  - "STM32H7 FreeRTOS UART4_IRQHandler에서 volatile 없는 rx_ready, ISR 안의 xQueueSend, 32바이트 정렬이 빠진 dma_rx_buf[250], 배리어 없는 SPSC 링버퍼를 감사해 줘"
  - "Cortex-M7 DMA TX/RX 버퍼 캐시 일관성과 MMIO 비트필드 RMW 경합 위험을 점검해 줘"
---

# Embedded ISR Concurrency and DMA Alignment Audit (KO catalog metadata)
