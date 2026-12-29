---
title: "ASTRA • AI-assisted RTL timing optimization"
portfolio_order: 2
date: 2026-09-15
tags: [vlsi, ai, verilog]
description: "Can an AI rewrite shorten a critical path without changing the circuit? We tested that question across six RTL designs."
tools: [Verilog, Yosys, OpenSTA, Sequential equivalence checking]
thumbnail: /assets/images/astra.png
---

*Pre-route timing for the multiply-accumulate chain. Both slack values moved closer to zero after the rewrite.*

## Following a timing violation back to RTL

A timing report points to cells and nets. The designer has to find the expression or register in the source that caused the delay. I co-built ASTRA to connect those two views and test proposed RTL edits against the same constraints.

## How we evaluated a rewrite

1. Synthesize the baseline with **Yosys** and use **OpenSTA** to locate the paths with the least slack.
2. Map the paths back to RTL. Generate separate edits for independent bottlenecks and try compatible changes together.
3. Repeat synthesis and timing analysis. Compare worst negative slack, total negative slack and area against the baseline.
4. Check sequential equivalence against the original RTL. We also tested the checker with intentionally faulty changes.

## Reading the result

On a multiply-accumulate chain, our team's best rewrite moved worst slack from **−0.3573 ns to −0.1661 ns**. Total negative slack moved from −3.7438 ns to −1.6220 ns. The violation magnitudes fell by **53.5% and 56.7%** respectively, with a 0.1% area increase.

Both values were still negative. The rewrite narrowed the timing gap, and a physical implementation would need its own post-route timing check. Across the six designs we evaluated, the largest benchmark included 49,935 cells and 13 clocks in five asynchronous domains.
