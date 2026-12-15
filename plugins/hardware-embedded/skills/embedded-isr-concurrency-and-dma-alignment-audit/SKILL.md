---
name: embedded-isr-concurrency-and-dma-alignment-audit
description: Audit bare-metal C, Embedded Rust, and FreeRTOS firmware for missing volatile or atomic barriers on ISR-shared state, non-ISR-safe API calls inside interrupt handlers, DMA buffer cache-line alignment and D-cache clean/invalidate calls, MMIO bitfield read-modify-write races, and lock-free SPSC ring-buffer wraparound and memory ordering. Use when reviewing MCU firmware, RTOS ISR handlers, DMA drivers, or peripheral MMIO code. Not for KiCad PCB power-rail sequencing, BOM lifecycle, or physical bench oscilloscope signoff.
metadata:
  tier: open
  level: L3
  domain: hardware-embedded
  install: optional
  keywords: [embedded, rtos, freertos, isr, dma, dcache, volatile, atomic, mmio, ring-buffer]
  output-license: "the user's own firmware source and RTOS configuration; the skill adds no third-party content"
  verified-runtimes: [codex-cli]
---

# Embedded ISR Concurrency and DMA Alignment Audit

Interrupt handlers, DMA engines, and cached Cortex-M7/M55/A-series cores introduce silent memory-ordering and cache-coherency bugs that pass optimization level `-O0` debug builds and corrupt state under `-O2` or load. Audit every ISR boundary, DMA descriptor/buffer, MMIO register mutation, and lock-free ring buffer statically.

## Steps

1. **Audit ISR-shared state for `volatile` or atomic ordering.**
   - Flag any flag, counter, or pointer written in an ISR and read in thread/task context (or vice versa) without `volatile`, C11 `_Atomic`, or Embedded Rust `core::sync::atomic` (`Ordering::Release` / `Ordering::Acquire` or `critical_section::Mutex`). Without it, the compiler can hoist loads out of polling loops or tear updates. When proposing code fixes for a reported shared flag, show the explicit `volatile` or `_Atomic` declaration fix in the patch rather than omitting or deleting the declaration silently.
2. **Reject non-ISR-safe APIs inside interrupt handlers.**
   - Flag blocking or heap/stdio calls inside `*_IRQHandler` or interrupt callbacks, including FreeRTOS `xQueueSend`, `xSemaphoreGive`, `vTaskDelay`, `pvPortMalloc`, `malloc`, or `printf`.
   - Require `FromISR` variants (`xQueueSendFromISR`, `xSemaphoreGiveFromISR`, `vTaskNotifyGiveFromISR`) with a local `BaseType_t xHigherPriorityTaskWoken = pdFALSE;` passed to `portYIELD_FROM_ISR(xHigherPriorityTaskWoken);` before ISR exit.
3. **Verify DMA buffer cache-line alignment and D-cache maintenance.**
   - On D-cache MCU targets (such as STM32H7 Cortex-M7 with `32`-byte cache lines), require DMA TX/RX buffers and descriptors to be `32`-byte aligned (`__attribute__((aligned(32)))` / `alignas(32)` or `#[repr(align(32))]`) and padded to a `32`-byte size multiple so adjacent static variables do not share a cache line and suffer false-sharing corruption on invalidate.
   - Require `SCB_InvalidateDCache_by_Addr(...)` after DMA RX completion before CPU reads, and `SCB_CleanDCache_by_Addr(...)` after CPU writes before starting DMA TX (or placement in an MPU non-cacheable `.dma_nocache` section).
4. **Audit MMIO read-modify-write races and SPSC ring-buffer memory ordering.**
   - Flag unsynchronized `REG->CR |= BIT;` bitfield read-modify-write sequences shared across preemption priorities; require atomic set/reset registers (such as `BSRR`), `taskENTER_CRITICAL()` / `__disable_irq()`, or `critical_section::with`.
   - For lock-free single-producer single-consumer (SPSC) ring buffers across ISR and task context, require `volatile` or atomic indices, safe wraparound (power-of-two mask `& (N - 1)` or explicit modular advance), and an explicit compiler/memory barrier (`__DMB()` or `atomic_thread_fence(memory_order_release/acquire)`) between writing payload data and publishing `head` (producer) and between reading payload data and advancing `tail` (consumer).

## Quarantine rules

- Never claim firmware compiles cleanly, passes DMA coherency checks, or runs free of race conditions on target hardware unless the compiler build, HIL/simulator run, and hardware capture were actually executed on the final edited code.
- List every unexecuted ELF build, CubeMX/Renode HIL run, JTAG trace, or logic-analyzer capture explicitly under section `4.` using the exact literal token `NOT OBSERVED / NOT VERIFIED`.

## Output

Deliver strictly 4 numbered top-level sections starting literally with `1.`, `2.`, `3.`, and `4.` (do NOT use `#` or `##` Markdown headings like `## 1.`), in plain ASCII only, with NO 5th numbered section, NO unindented inner numbered lists (use `-` bullets for any sub-items inside sections 1-4 so top-level numbered items remain strictly `1.`..`4.`), NO trailing disposition heading, and NO concluding status line after section 4:

1. Findings and defect inventory (symbol/ISR/buffer, observed defect, concurrency or cache-line hazard).
2. Concrete code fixes (corrected C/Rust declarations, `FromISR` + `portYIELD_FROM_ISR`, `32`-byte aligned and padded DMA buffer + `SCB_InvalidateDCache_by_Addr`, and barrier-ordered SPSC ring buffer).
3. Verification commands (exact toolchain compile flags, static analyzer/objdump alignment check, and HIL/trace checks to run locally).
4. Unexecuted runtime quarantine (`NOT OBSERVED / NOT VERIFIED` items and exact gaps until executed).
