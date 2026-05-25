---
# Save as: _projects/vlsi-design.md  (or wherever your projects collection lives)
# Required: layout, title, date
# Optional: tags, excerpt, icon, cover_image, course, team, tools
layout: project
title: "VLSI Design — Q-Learning Hardware Accelerator"
date: 2025-12-01
tags: [vlsi, asic, machine-learning]
excerpt: "Custom ASIC accelerator for Q-learning achieving single-cycle Q-value updates at 100 MHz with an 11.39 µW power envelope."
icon: "⌬"
cover_image: /assets/images/Final chip layout.png
course: "EE671 — VLSI Design"
team:
  - Hemang Dave
  - Jay Patel
  - Saravan Kumar Boddeda
  - Srivathsa Thotakura
tools:
  - Cadence Genus (Synthesis)
  - Cadence Innovus (Physical Design)
  - Icarus Verilog (Simulation)
---

## Overview

- Implemented a **pipelined Q-learning agent** (64×4 state-action space) in **Verilog** using sequential logic, with a hardware-optimized Q-update datapath (FSM, state storage, fixed-point) achieving one update per clock cycle.
- Executed the complete **ASIC design flow** — RTL, synthesis, and place-and-route — using **Cadence Innovus**.
- Designed **transistor-level layouts** for X1/X2 inverter, NOR gate, and DFF using **Magic VLSI** with the **Sky130A PDK**.

We took Q-learning — a fundamental machine learning algorithm used in everything from game AI to autonomous robots — and built a custom chip to accelerate it. This wasn't just about making things faster; it was about taking an algorithm from theory all the way to physical silicon.

## The Big Idea

Imagine you're building a robot that needs to navigate a maze. Software-based Q-learning works, but it's slow and power-hungry. For real-time robotics applications like autonomous drones or mobile robots that need to make split-second decisions, milliseconds matter. Our solution? Design a dedicated hardware accelerator that can update Q-values in a single clock cycle.

## From Algorithm to Silicon

### Stage 1 · Designing the Brain (RTL)

We started by implementing the `Bellman equation` — the mathematical heart of Q-learning — in Verilog. Our design features:

- A **Q-table storing 1,024 entries** (64 states × 4 actions)
- A **4-stage pipeline** for parallel processing
- Smart **data forwarding logic** to handle hazards

```
Training loop: 5,000 episodes
Success rate: Converged! ✓
Agent status: Successfully learned optimal policy
```

![Waveform — state transitions, actions, and Q-value updates over time](/assets/images/waveform.png)

> Did we fix the hold violation completely? Not quite. We got it down to **-0.212 ns**, which is manageable but not perfect.

## Stat Tiles (optional)

If you want the three-up stat grid inline, write it as raw HTML inside markdown:

```html
<ul class="article__stats">
  <li class="article__stat"><span class="label">Clock</span><span class="value">100 MHz</span></li>
  <li class="article__stat"><span class="label">Power</span><span class="value">11.39 µW</span></li>
  <li class="article__stat"><span class="label">Throughput</span><span class="value">1 cyc/update</span></li>
</ul>
```

Kramdown (Jekyll's default markdown processor) lets you embed HTML blocks directly. No special config required.
