---
summary: "ベアメタルC、Embedded Rust、FreeRTOSファームウェアのISR共有状態におけるvolatile/原子バリア欠落、ISR内非安全API呼び出し、DMAバッファの32バイトキャッシュライン整列とD-cache無効化漏れ、MMIO RMW競合、SPSCリングバッファ順序を監査します。"
use-when: "MCUファームウェア、RTOS ISRハンドラ、DMAドライバ、周辺MMIOコードをレビューするときに使います。"
not-for: "KiCad PCB電源シーケンス、BOMライフサイクル管理、実機オシロスコープ評価サインオフには向きません。"
sample-prompts:
  - "STM32H7 FreeRTOSのUART4_IRQHandler内でvolatileなしのrx_ready、ISR内のxQueueSend、32バイト整列漏れdma_rx_buf[250]、バリアなしSPSCリングバッファを監査して"
  - "Cortex-M7のDMAキャッシュコヒーレンシとMMIO読み出し変更書き込み競合をチェックして"
---

# Embedded ISR Concurrency and DMA Alignment Audit (JA catalog metadata)
