---
title: "Gestura • Haptic hand exoskeleton"
short_title: "Gestura"
portfolio_order: 1
date: 2026-04-01
tags: [robotics, embedded, fpga]
description: "A wearable hand controller turns collisions in MuJoCo into resistance and vibration that the wearer can feel."
tools: [PYNQ-Z2, Verilog, C++, Python, MuJoCo]
thumbnail: /assets/images/gestura.jpg
cover_image: /assets/images/gestura-demo.jpg
---

## Closing a hand around a virtual object

Try closing your hand around an imaginary ball. Your fingers keep going until they touch your palm. In a simulation the virtual hand can stop at the surface of the ball, even as the real fingers continue moving. I built Gestura to bring that moment of contact back to the wearer.

## Prototype demonstration

<video controls playsinline preload="none" poster="{{ '/assets/images/gestura-demo.jpg' | relative_url }}" style="display:block;width:100%;height:auto" aria-label="Gestura glove and laptop demonstration">
  <source src="{{ '/assets/video/gestura.mp4' | relative_url }}" type="video/mp4">
  <a href="{{ '/assets/video/gestura.mp4' | relative_url }}">Watch the Gestura demonstration</a>
</video>

*In this silent demonstration I flex the instrumented glove beside the laptop running the hand simulation.*

## From hand motion to virtual contact

In the photograph below, the white links follow the fingers as they bend. The small boards at the joints carry encoders that measure rotation. Flex sensors provide another view of finger bending, while the inertial sensors help describe how the hand itself is moving. That separation matters when the wearer rotates a wrist while keeping the same grip.

The exoskeleton combines flex sensors, encoders and inertial measurement units. I implemented the acquisition logic in **Verilog on a PYNQ-Z2**, using an I2C multiplexer and daisy-chained encoders to read multiple channels.

<figure style="margin:1.5rem auto;max-width:30rem">
<img src="{{ '/assets/images/gestura.jpg' | relative_url }}" alt="Gestura finger linkages, encoders and forearm electronics on the prototype glove" loading="lazy" style="width:100%;height:auto">
<figcaption>Finger linkages and encoders on the glove, with the electronics mounted along the forearm.</figcaption>
</figure>

## Returning a signal to the wearer

C++ and Python code fuse the sensor readings into a hand state and stream it to **MuJoCo**. The simulation computes contact between the virtual hand and its surroundings.

I mapped collisions back to two kinds of feedback. Servos resist movement, while vibration motors signal contact. As the wearer responds, the sensors capture the next hand position and the loop repeats.

Consider closing just the index finger. Until the simulated fingertip reaches an object, the hand model follows the incoming pose. At contact, a vibration can mark the instant of impact, while resistance gives the finger a physical cue about the virtual surface. One interaction passes through the FPGA, the hand model, the simulator and the actuators before it reaches the wearer again.

I developed Gestura as a course project under the guidance of Prof. Siddharth Tallur at IIT Bombay.
