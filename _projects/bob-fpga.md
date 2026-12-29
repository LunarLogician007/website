---
title: "Bob • An FPGA inside an FPGA"
portfolio_order: 1
date: 2026-09-27
tags: [fpga, verilog, digital-design]
description: "I built a 400-LUT fabric on a PYNQ-Z2 and a toolchain that loads new designs over JTAG without rebuilding the host."
tools: [Verilog, Vivado, VPR, Python, DirtyJTAG]
thumbnail: /assets/images/bob-fpga.png
---

*Vivado worst slack across six host builds, M21 through M26. Each bar represents a different implementation of Bob on the XC7Z020.*

## Two bitstreams, one board

What would it take to run my own programmable logic architecture on an FPGA I already owned? I built Bob in Verilog and used Vivado to turn the programmable logic on a Zynq XC7Z020 into a second, smaller FPGA.

The host bitstream defines a **10 × 10 grid of configurable logic blocks**. Together they expose 400 guest LUTs, carry chains, flip-flops, two block RAMs and two DSP slices. The second bitstream tells those resources which circuit to implement.

## Getting a design onto the fabric

I generated interconnect from VPR's routing-resource graph and mapped routing switches onto LUT6, MUXF7 and MUXF8 primitives. My Python tools encode the placement, routing and logic choices for each guest design. A Raspberry Pi Pico running DirtyJTAG sends the configuration over JTAG.

A CRC checks the configuration stream. Frame readback lets me inspect what was written to a BRAM shadow copy. A separate set of hardware tests checks what the circuit actually does.

## What fit on the XC7Z020

The host used **38,676 LUTs (72.7%)** and 86.9% of the slices. Vivado reported +0.287 ns worst slack for the host. At a 1 MHz JTAG clock the board passed **74 of 74 checks**. Guest timing depends on the particular paths the router selects.

[Explore Bob's RTL, toolchain and board tests on GitHub](https://github.com/LunarLogician007/bob_full_v1)
