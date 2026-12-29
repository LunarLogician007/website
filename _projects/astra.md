---
title: "ASTRA • AI-assisted RTL timing optimization"
short_title: "ASTRA"
portfolio_order: 3
date: 2026-09-15
tags: [vlsi, ai, verilog]
description: "Can an AI rewrite shorten a critical path without changing the circuit? We tested that question across six RTL designs."
tools: [Verilog, Yosys, OpenSTA, Sequential equivalence checking]
thumbnail: /assets/images/astra.png
---

*Pre-route timing for the multiply-accumulate chain. Both slack values moved closer to zero after the rewrite.*

## Following a timing violation back to RTL

A timing report points to cells and nets. The designer has to find the expression or register in the source that caused the delay. I co-built ASTRA to connect those two views and test proposed RTL edits against the same constraints.

## Why one good edit can hide another

Suppose two independent paths miss timing by almost the same amount. Shortening the slower one moves the other to the top of the report. The headline worst slack barely changes, even though the first edit worked.

We let separate agents target different paths and then tried compatible edits together. After each rewrite we ran synthesis and timing again under the same constraints. We looked at the worst violation, the sum of violations across endpoints and the area cost. That gave us a way to see whether an edit helped one path at the expense of the rest of the design.

## What counts as a correct rewrite?

A faster arithmetic expression is only useful if it produces the right bits on the right cycle. We tested the checker with deliberately faulty rewrites as well as equivalent ones. For single-clock designs, our flow could use EQY or build a comparison circuit in Yosys and try temporal induction.

When a proof remained inconclusive, a bounded check could still find a failing sequence of inputs. We recorded the depth limit because a bug could surface one cycle beyond it. Multiple clocks made that distinction especially important. Two unrelated clocks can arrive in different orders, so a test that advances every register together can skip real behaviors.

## Reading the result

On a multiply-accumulate chain, our team's best rewrite moved worst slack from **−0.3573 ns to −0.1661 ns**. Total negative slack moved from −3.7438 ns to −1.6220 ns. The violation magnitudes fell by **53.5% and 56.7%** respectively, with a 0.1% area increase.

Both values were still negative. The rewrite narrowed the timing gap, and a physical implementation would need its own post-route timing check. Across the six designs we evaluated, the largest benchmark included 49,935 cells and 13 clocks in five asynchronous domains.
