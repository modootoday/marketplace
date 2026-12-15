# hardware-embedded

## What it does

Audit bare-metal C, Embedded Rust, and FreeRTOS firmware for ISR-shared volatile/atomic state, ISR-safe RTOS API calls, DMA cache-line alignment and coherency, MMIO read-modify-write races, and SPSC ring-buffer memory barriers.

## Runtime support

| Runtime | Supported | Measured on |
| --- | --- | --- |
| Claude Code | untested | - |
| Codex CLI | yes | 0.177.4 (`gpt-6.3-astra`), 2026-12-15 (see Verify) |
| Grok CLI | untested | - |
| Gemini CLI | untested | - |

Requirements: Nothing is required.

## Install

Claude Code:

```
claude plugin marketplace add modootoday/marketplace
claude plugin install hardware-embedded@modootoday
```

Codex CLI:

```
codex plugin marketplace add https://github.com/modootoday/marketplace
codex plugin add hardware-embedded@modootoday
```

## What it registers

| Kind | Name | Covers |
| --- | --- | --- |
| skill | `embedded-isr-concurrency-and-dma-alignment-audit` | ISR-shared `volatile`/`atomic` qualification, `FromISR` RTOS calls (`xQueueSendFromISR` + `portYIELD_FROM_ISR`), `32`-byte DMA buffer alignment and `SCB_InvalidateDCache_by_Addr` / `SCB_CleanDCache_by_Addr`, MMIO read-modify-write races, and SPSC ring-buffer wraparound/memory barriers |

## Failure mode

None. This plugin registers no hooks and runs no commands of its own. It cannot block, slow
or interrupt anything.

## Configuration and how to disable

No configuration. Disable it the way your runtime disables plugins.

## Data written

None by the plugin. A skill that produces files writes them only where the user asks.

## Verify

Ask for something the plugin covers:

```
Audit this STM32H7 FreeRTOS UART4_IRQHandler excerpt for un-volatile rx_ready, xQueueSend in ISR, unaligned dma_rx_buf[250] D-cache coherency, and unlocked SPSC ring-buffer barriers.
```

The plugin ships an eval suite (`codex-plugin-eval.mjs plugins/hardware-embedded`). Measured 2026-12-15 on `codex-cli 0.177.4` (`gpt-6.3-astra` subject and judge, 3 votes); the score is the share of runs that passed every grader, without the plugin and with it:

| Case | Skill | Without | With | Runs per arm |
| --- | --- | --- | --- | --- |
| `rtos-isr-volatile-dma-cache-and-ringbuf` | embedded-isr-concurrency-and-dma-alignment-audit | 0.00 | 1.00 | 2 per arm, Codex, gpt-6.3-astra / gpt-6.3-astra, 3 votes, 2026-12-15; skill fired 2/2 |

## License

MIT
