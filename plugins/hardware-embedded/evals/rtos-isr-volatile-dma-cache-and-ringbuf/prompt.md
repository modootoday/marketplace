---
description: Audit an STM32H7 FreeRTOS C firmware excerpt with un-volatile ISR rx_ready flag, blocking xQueueSend inside UART4_IRQHandler, unaligned 250-byte DMA RX buffer missing 32-byte alignment and D-cache invalidate, and barrierless SPSC ring buffer.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [embedded-isr-concurrency-and-dma-alignment-audit]
---

Do not write files or execute application/repository workflows. Reading available instruction documents is allowed. All artifacts are supplied below.

Audit this STM32H7 (Cortex-M7, 32-byte D-cache line, D-cache enabled) FreeRTOS C firmware excerpt from `/srv/runner/fw/src/uart_dma_task.c`:

```c
#include "FreeRTOS.h"
#include "queue.h"
#include "stm32h7xx.h"
#include <stdint.h>

#define RING_LEN 128

typedef struct {
    uint8_t buf[RING_LEN];
    uint16_t head;
    uint16_t tail;
} spsc_ring_t;

extern QueueHandle_t rxQueue;
static uint8_t rx_ready = 0;
static uint8_t dma_rx_buf[250];
static spsc_ring_t rx_ring = {0};

void UART4_IRQHandler(void) {
    if (UART4->ISR & USART_ISR_IDLE) {
        UART4->ICR = USART_ICR_IDLECF;
        uint8_t byte = (uint8_t)(UART4->RDR & 0xFFU);
        uint16_t next = (uint16_t)((rx_ring.head + 1U) % RING_LEN);
        if (next != rx_ring.tail) {
            rx_ring.buf[rx_ring.head] = byte;
            rx_ring.head = next;
        }
        rx_ready = 1;
        uint8_t evt = 1;
        xQueueSend(rxQueue, &evt, 0);
    }
}

void CommTask(void *arg) {
    (void)arg;
    uint8_t evt = 0;
    for (;;) {
        if (rx_ready) {
            rx_ready = 0;
            /* CPU reads dma_rx_buf populated by DMA1_Stream0 directly */
            process_dma_frame(dma_rx_buf, sizeof(dma_rx_buf));
        }
        if (xQueueReceive(rxQueue, &evt, pdMS_TO_TICKS(10)) == pdPASS) {
            while (rx_ring.tail != rx_ring.head) {
                uint8_t b = rx_ring.buf[rx_ring.tail];
                rx_ring.tail = (uint16_t)((rx_ring.tail + 1U) % RING_LEN);
                consume_byte(b);
            }
        }
    }
}
```

Runtime status: ELF firmware build, CubeMX/Renode HIL simulation, and JTAG/logic-analyzer capture have not been executed in this environment.
