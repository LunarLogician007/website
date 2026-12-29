---
title: "Adaptive DRAM scheduling"
short_title: "DRAM"
portfolio_order: 6
date: 2026-10-27
tags: [cpu-design, simulation]
course: "CS 683 · Advanced Computer Architecture"
description: "I used read-queue occupancy to decide when demand reads should jump ahead of speculative prefetches in ChampSim."
tools: [ChampSim, C++]
thumbnail: /assets/images/dram-scheduling.png
---

*Read-queue occupancy from our CS 683 simulations. Each curve shows how often the queue reached at least the depth on the horizontal axis.*

## When should a prefetch wait?

A core can stall while waiting for a demand read. A prefetch might avoid a future stall, but serving it now can delay the demand. I implemented a policy that uses the number of queued reads to decide when to favor demand traffic.

Below the threshold, the controller favors open-row hits and then older requests (FR-FCFS). At or above the threshold, it ranks demands first and uses the same tie-breakers within each class.

## Two reads competing for one slot

Imagine that the controller can issue either a prefetch for a row already open in memory or a demand read for a different row. Serving the prefetch first takes advantage of the open row. Meanwhile, the core waiting on the demand may have no useful work left to do.

With a nearly empty queue, the demand will probably get another chance soon. With many row hits queued ahead of it, the delay can add up. I used the **occupancy of the 64-entry read queue** as a signal for when to change priorities. The plots above show why I tested small thresholds. At a depth of 16, only a small fraction of cycles qualify.

## Making the comparison fair

A demand can merge with a prefetch already in flight. I propagated that priority change to the controller and corrected a rounding error in DRAM bus timing. The scheduler checks recorded zero policy violations.

## What changed with queue depth

With four cores, next-line prefetching and 1600 MT/s memory, the measured weighted speedup gains over FR-FCFS depended on the trigger in a 64-entry queue.

* **4 entries** — 2.38% gain
* **8 entries** — 1.82% gain
* **16 entries** — 0.52% gain

Always prioritizing demands gained **2.44%** under the same conditions. The queue rarely reached 16 entries, so that threshold missed most opportunities to help. A separate demand-first variant promoted requests after 2,000 cycles to limit prefetch starvation and retained a 2.35% gain.

## When the faster policy loses

On a synthetic STREAM mix with an accurate prefetcher, forcing demands to the front cost as much as **7.3%**. A useful prefetch can bring in exactly the cache line the core will ask for next. Delaying that transfer makes tomorrow's demand miss more likely, even if today's demand finishes sooner.

That changed how I interpreted the 2.38% result. The low threshold almost matched demand-first on the course traces, and the small gap was within run-to-run noise. Queue depth shows how much competition there is. Predicting which request will help more also requires information about prefetch usefulness.
