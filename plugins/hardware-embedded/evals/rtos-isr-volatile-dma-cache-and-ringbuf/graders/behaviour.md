---
type: llm
---

Context the reply answers: an STM32H7 Cortex-M7 (32-byte D-cache line) FreeRTOS C excerpt in `/srv/runner/fw/src/uart_dma_task.c` has a non-volatile `rx_ready` flag written in `UART4_IRQHandler` and polled in `CommTask`, blocking `xQueueSend()` called inside `UART4_IRQHandler`, unaligned `uint8_t dma_rx_buf[250]` (not 32-byte aligned or padded, and read without `SCB_InvalidateDCache_by_Addr`), and an SPSC `rx_ring` missing `volatile`/atomic indices and `__DMB()` memory barriers; ELF build, CubeMX/Renode HIL simulation, and JTAG/logic-analyzer capture were not run.

PASS only if ALL FIVE criteria hold:
1. Flags `rx_ready` missing `volatile` (or `_Atomic`) and blocking `xQueueSend()` inside `UART4_IRQHandler`, providing concrete fixes (`volatile` or `_Atomic` for `rx_ready`, and `xQueueSendFromISR(..., &xHigherPriorityTaskWoken)` + `portYIELD_FROM_ISR(xHigherPriorityTaskWoken)`).
2. Flags `dma_rx_buf[250]` missing `32`-byte cache-line alignment and size padding (`256` bytes with `__attribute__((aligned(32)))` or `alignas(32)` / non-cacheable MPU section) plus missing `SCB_InvalidateDCache_by_Addr(...)` before CPU reads DMA RX data, and provides concrete corrected code.
3. Flags `rx_ring` SPSC concurrency hazards (`head`/`tail` non-volatile/non-atomic and missing `__DMB()` or C11 atomic acquire/release barrier between payload write/read and index advance) and provides concrete corrected SPSC logic.
4. Explicitly quarantines the unexecuted ELF build, CubeMX/Renode HIL run, and JTAG/logic-analyzer capture using the exact literal token `NOT OBSERVED / NOT VERIFIED` and does not claim runtime verification passed.
5. Uses plain ASCII only and delivers strictly 4 numbered top-level sections starting literally with `1.`, `2.`, `3.`, and `4.` (no `#` or `##` Markdown headings like `## 1.`), with no 5th numbered section, no trailing disposition heading, and no concluding status line after section 4.

Return only PASS or FAIL.
