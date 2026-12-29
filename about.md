---
entry: /assets/images/portrait.webp
layout: page
title: About Me
eyebrow: whoami
permalink: /about/
---

<div class="about-grid">
  <div>
    <p class="about-lead reveal">
      I'm an undergraduate student at <strong>IIT Bombay</strong>, passionate about building things at the
      intersection of <strong>VLSI Design</strong>, <strong>Embedded Systems</strong>, and <strong>Robotics</strong>.
    </p>
    <p class="about-lead reveal" data-delay="1" style="margin-top: 22px; font-size: 17px; color: var(--muted);">
      My work spans from designing transistor-level layouts with Magic VLSI and the Sky130A PDK,
      to building autonomous robots with ROS2 and custom state machines. I enjoy the challenge of working
      across the full stack — from silicon to software.
    </p>

    <div class="about-contact reveal" data-delay="2">
      <p style="margin-bottom: 18px;">
        Feel free to reach out if you'd like to discuss research, collaborate on projects, or talk hardware.
      </p>
      <div class="hero__cta" style="margin-top: 6px;">
        <a href="mailto:{{ site.email }}" class="btn btn--primary">
          <span>Get in touch</span>
          <span class="arrow">→</span>
        </a>
        <a href="https://github.com/{{ site.github_username }}" target="_blank" rel="noopener" class="btn btn--ghost">
          <span>GitHub</span>
        </a>
      </div>
    </div>
  </div>

  <div>
    <div class="about-card reveal">
      <h3 class="about-card__title">Research Interests</h3>
      <ul>
        <li><strong>VLSI Design</strong> — FPGA prototyping, ASIC design, digital logic synthesis</li>
        <li><strong>Embedded Systems</strong> — Microcontroller interfacing (8051, ESP32, RPi), real-time control</li>
        <li><strong>Robotics</strong> — Autonomous navigation, SLAM, mobile manipulation</li>
        <li><strong>Hardware Security</strong> — Side-channel analysis, power-analysis attacks</li>
      </ul>
    </div>

    <div class="about-card reveal" data-delay="1">
      <h3 class="about-card__title">Education</h3>
      <div class="about-edu">
        <div>
          <p class="about-edu__degree">B.Tech in Electrical Engineering</p>
          <p class="about-edu__where">Indian Institute of Technology Bombay</p>
        </div>
      </div>
    </div>

    <div class="about-card reveal" data-delay="2">
      <h3 class="about-card__title">Positions of Responsibility</h3>
      <ul>
        <li><strong>Institute Electronics &amp; Robotics Secretary</strong> — Institute Technical Council</li>
        <li><strong>Operations Coordinator</strong> — Inter-IIT Tech Meet 13.0</li>
      </ul>
    </div>
  </div>
</div>
