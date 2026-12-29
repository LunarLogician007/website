---
title: "Pipelined RISC-V SoC"
portfolio_order: 3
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

## Following an interrupt on the board

A button press provided a GPIO event. We could inspect internal signals with Vivado's integrated logic analyzer and read test results over UART. The FPGA implementation met its **10 ns clock period**.

## Fixing the shortest paths

After ASIC routing we had more than **5,300 hold violations**. Some of the shortest register paths ran between neighboring stages and through CSR forwarding logic. Filler cells had left little room for delay buffers.

I contributed to debugging, timing closure and physical verification. Our team freed placement sites, ran a hold repair pass in Innovus with cell resizing enabled, restored the fillers and checked the layout again.

The final layout met **100 MHz** with positive setup slack and zero remaining hold, design-rule or antenna violations. The post-route reports gave a core area of 297,813 µm² and estimated power of 52.1 mW.
