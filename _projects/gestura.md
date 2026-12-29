---
title: "Gestura • Haptic hand exoskeleton"
portfolio_order: 6
date: 2026-04-01
tags: [robotics, embedded, fpga]
description: "A wearable hand controller turns collisions in MuJoCo into resistance and vibration that the wearer can feel."
tools: [PYNQ-Z2, Verilog, C++, Python, MuJoCo]
thumbnail: /assets/images/gestura-demo.jpg
---

## Prototype demonstration

<video controls playsinline preload="metadata" poster="{{ '/assets/images/gestura-demo.jpg' | relative_url }}" style="display:block;width:100%;height:auto" aria-label="Gestura glove and laptop demonstration">
  <source src="{{ '/assets/video/gestura.mp4' | relative_url }}" type="video/mp4">
  <a href="{{ '/assets/video/gestura.mp4' | relative_url }}">Watch the Gestura demonstration</a>
</video>

*In this silent demonstration I flex the instrumented glove beside the laptop running the hand simulation.*

## From hand motion to virtual contact

I built Gestura to answer a tactile question. If I close my hand around a virtual object, how can I feel where its surface begins?

The exoskeleton combines flex sensors, encoders and inertial measurement units. I implemented the acquisition logic in **Verilog on a PYNQ-Z2**, using an I2C multiplexer and daisy-chained encoders to read multiple channels.

<figure style="margin:1.5rem auto;max-width:30rem">
<img src="{{ '/assets/images/gestura.jpg' | relative_url }}" alt="Gestura finger linkages, encoders and forearm electronics on the prototype glove" loading="lazy" style="width:100%;height:auto">
<figcaption>Finger linkages and encoders on the glove, with the electronics mounted along the forearm.</figcaption>
</figure>

## Returning a signal to the wearer

C++ and Python code fuse the sensor readings into a hand state and stream it to **MuJoCo**. The simulation computes contact between the virtual hand and its surroundings.

I mapped collisions back to two kinds of feedback. Servos resist movement, while vibration motors signal contact. As the wearer responds, the sensors capture the next hand position and the loop repeats.

I developed Gestura as a course project under the guidance of Prof. Siddharth Tallur at IIT Bombay.
