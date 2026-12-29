---
title: "Bob • An FPGA inside an FPGA"
short_title: "Bob"
portfolio_order: 2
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

## How a counter becomes a circuit

Take a four-bit counter as an example. Each tick needs the old count, logic to add one and somewhere to store the result. In Bob, the flip-flops hold the count and the carry chain passes a carry from one bit to the next. The router also has to get the output bits to the pins I want to observe. A design can have plenty of free LUTs and still be difficult to route.

That distinction shaped the fabric. I used the host FPGA's dedicated multiplexers to build routing switches. Between builds M22 and M23, the fabric grew from 81 to 100 blocks while host LUT use dropped from 38,184 to 36,710. The timing margin shrank to just 0.048 ns. The plot above shows how much that margin changed as the implementation evolved.

## Replaying a moment on the board

When a sequential circuit goes wrong, resetting it can erase the interesting part. I added a snapshot command that freezes the guest clock and reads the flip-flops through the capture path. To replay a snapshot, the tool temporarily writes those values into the initialization bits, pulses the fabric's global restore signal and puts the original configuration back.

This lets me start from a particular count, advance a few cycles and repeat the same experiment. It also explains why the configuration readback and the state capture serve different purposes. One tells me how I programmed the counter. The other tells me what number it has reached.

## What fit on the XC7Z020

The host used **38,676 LUTs (72.7%)** and 86.9% of the slices. Vivado reported +0.287 ns worst slack for the host. At a 1 MHz JTAG clock the board passed **74 of 74 checks**. Guest timing depends on the particular paths the router selects.

[Explore Bob's RTL, toolchain and board tests on GitHub](https://github.com/LunarLogician007/bob_full_v1)
