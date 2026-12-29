---
short_title: "VLSI"
portfolio_order: 7
title: "VLSI Design — Q-Learning Hardware Accelerator"
description: "We pipelined a maze-solving agent to update one Q-value per cycle, then traced a hold violation back to the forwarding logic."
date: 2025-12-01
tags: [vlsi, asic, machine-learning]
icon: "🔬"
featured: true
guide: "EE671 — VLSI Design"
thumbnail: "/assets/images/Final chip layout.png"
---

## What the agent remembers

At a junction in a maze, an agent can choose to go up, down, left or right. The choice that looks good now may lead to a dead end several moves later. Our hardware stores a score for each possible move from each square. As the agent explores, a reward at the goal gradually changes the scores for moves that led there.

In the maze implementation, 64 states and four possible actions give **256 state-action pairs**. For each step, the circuit reads the current score and the best score available from the next square. It combines the new reward with that estimate and moves the old score partway toward the result.

## Updating the same square twice

We split the Verilog datapath into four stages so several updates could be in flight at once. Once the pipeline filled, it could finish **one update per clock**. Any individual update still took several stages to reach the table.

Now imagine the agent tries to walk through a wall and stays on the same square. It can immediately ask for a score that the previous operation is still updating. Reading the table alone would return the old score. A forwarding path lets the newer value go directly to the next operation.

![Simulation showing state transitions, actions and Q-value updates](/assets/images/waveform.png)

We used a simulated maze to watch the agent's decisions change across 5,000 training episodes. The waveform let us inspect one decision at a time and follow the selected action through to the table write.

## From Verilog to the layout above

Cadence Genus mapped the design to 4,234 combinational cells and 6,066 sequential cells. We used Innovus to place those cells, distribute power, build the clock tree and route the signals. The design targeted a 10 ns clock period, or 100 MHz. The reported power estimate was 11.39 µW.

## The path that was too fast

The forwarding path solved a data dependency but also created a short physical path between registers. The new data could reach the receiving register while it still needed the previous value to remain stable. We tried adding buffers and adjusting clock skew. The final reported hold slack was **−0.212 ns**.

The layout passed design-rule, antenna and connectivity checks. The remaining negative hold slack meant timing closure was still open. That distinction mattered when I later worked on the [pipelined RISC-V SoC]({{ '/projects/riscv-soc/' | relative_url }}), where the team had to make room for delay buffers after routing.

**Team** — Hemang Dave, Jay Patel, Saravan Kumar Boddeda and Srivathsa Thotakura
