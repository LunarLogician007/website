---
title: "Pipelined RISC-V SoC"
short_title: "RISC-V"
portfolio_order: 5
date: 2026-05-01
tags: [cpu-design, asic, fpga, vlsi]
course: "EE 705 · VLSI Design Lab"
description: "From GPIO interrupts on a five-stage processor to closing thousands of short timing paths in a 100 MHz ASIC layout."
tools: [Vivado, Cadence Genus, Cadence Innovus]
thumbnail: /assets/images/riscv-soc.jpg
---

*Final routed layout of our RISC-V SoC, from the EE 705 team report.*

## My part in the processor

I co-developed the control and status registers (CSRs) and machine-mode interrupt handling for our team's five-stage RV32I/M processor. My integration work connected the GPIO interrupt source, trap logic and CSR instructions to the pipeline.

Our design used forwarding and load-use stalls to handle data dependencies. Alongside the CPU, we integrated a Booth multiplier, a UART transmitter and a Q16.16 arithmetic unit for division, square root and arctangent.

## What happens when I press the button?

A button press looks simple from outside the processor. Inside it, one instruction might be writing a register while another is being decoded and a third is being fetched. Taking an interrupt means deciding where execution should resume and which pending instructions may still change architectural state.

That is where the CSRs come in. In machine mode, the saved program counter gives the handler a return point, the cause register identifies the event and the trap vector tells the core where to jump. A return from the handler has to restore the right control state before normal execution continues.

For integration, I had to think about those registers as part of the pipeline. If one instruction changes a CSR and a following instruction needs its new value, waiting for writeback can expose stale data. Forwarding lets the consumer see the new value earlier. Later, those short connections showed up in our physical timing reports.

## Following an interrupt on the board

A button press provided a GPIO event. We could inspect internal signals with Vivado's integrated logic analyzer and read test results over UART. The FPGA implementation met its **10 ns clock period**.

## Fixing the shortest paths

After ASIC routing we had more than **5,300 hold violations**. Some of the shortest register paths ran between neighboring stages and through CSR forwarding logic. Filler cells had left little room for delay buffers.

A setup check asks whether data arrives in time for the next clock edge. A hold check asks whether the old value stays stable long enough after the current edge. Slowing down the next edge would give the long paths more time, but it would do little for these short paths.

I contributed to debugging, timing closure and physical verification. Our team freed placement sites, ran a hold repair pass in Innovus with cell resizing enabled, restored the fillers and checked the layout again.

The final layout met **100 MHz** with positive setup slack and zero remaining hold, design-rule or antenna violations. The post-route reports gave a core area of 297,813 µm² and estimated power of 52.1 mW.
