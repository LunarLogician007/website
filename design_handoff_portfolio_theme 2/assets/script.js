/* === site interactions === */

(function () {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- reveal on scroll ---- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(el => io.observe(el));

  /* ---- scroll progress + nav active (homepage only) ---- */
  const bar = $('#scroll-progress');
  const navLinks = $$('.nav__link');
  const sections = [
    { id: 'top', href: 'index.html' },
    { id: 'experience', href: 'index.html' },
    { id: 'projects', href: 'index.html' },
    { id: 'blogs', href: 'index.html' },
  ].map(s => ({ ...s, el: document.getElementById(s.id) })).filter(s => s.el);
  const onHomePage = sections.length > 0;

  function onScroll() {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const p = max > 0 ? (h.scrollTop / max) * 100 : 0;
    if (bar) bar.style.setProperty('--p', p + '%');

    // active link on homepage only
    if (onHomePage) {
      const y = window.scrollY + window.innerHeight * 0.35;
      let active = sections[0];
      for (const s of sections) {
        if (s.el.offsetTop <= y) active = s;
      }
      const idMap = { top: 'index.html', experience: 'about.html', projects: 'projects.html', blogs: 'blog.html' };
      // (active section maps to itself on homepage — only home nav is highlighted)
      navLinks.forEach(l => {
        const isHome = l.getAttribute('href') === 'index.html';
        l.classList.toggle('is-active', isHome);
      });
    }

    // timeline progress
    const timeline = $('#timeline');
    const tp = $('#timeline-progress');
    if (timeline && tp) {
      const rect = timeline.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.7;
      const end = vh * 0.3;
      const total = rect.height + (start - end);
      const passed = Math.min(Math.max(start - rect.top, 0), total);
      const ratio = Math.min(1, passed / Math.max(1, rect.height));
      tp.style.setProperty('--progress', (ratio * 100) + '%');

      // light up dots whose top crossed mid-viewport
      $$('.timeline__item', timeline).forEach(item => {
        const r = item.getBoundingClientRect();
        item.classList.toggle('is-active', r.top < vh * 0.55);
      });
    }
  }
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- typing cycle ---- */
  const cycleEl = $('#hero-cycle');
  if (cycleEl && !prefersReduced) {
    const words = [
      'silicon.', 'circuits.', 'robots.', 'ASICs.', 'mesh networks.', 'co-bots.', 'real things.'
    ];
    let wi = 0, ci = 0, deleting = false;
    function tick() {
      const word = words[wi];
      if (!deleting) {
        ci++;
        cycleEl.textContent = word.slice(0, ci);
        if (ci === word.length) {
          deleting = true;
          return setTimeout(tick, 1400);
        }
      } else {
        ci--;
        cycleEl.textContent = word.slice(0, ci);
        if (ci === 0) {
          deleting = false;
          wi = (wi + 1) % words.length;
          return setTimeout(tick, 220);
        }
      }
      setTimeout(tick, deleting ? 35 : 70);
    }
    setTimeout(tick, 600);
  }

  /* ---- mouse spotlight ---- */
  const spot = $('#bg-spot');
  if (spot && !prefersReduced && !('ontouchstart' in window)) {
    let rx = 50, ry = 30;
    let tx = 50, ty = 30;
    window.addEventListener('mousemove', (e) => {
      tx = (e.clientX / window.innerWidth) * 100;
      ty = ((e.clientY + window.scrollY) / document.documentElement.scrollHeight) * 100;
    }, { passive: true });
    function loop() {
      rx += (tx - rx) * 0.06;
      ry += (ty - ry) * 0.06;
      spot.style.setProperty('--mx', rx + '%');
      spot.style.setProperty('--my', ry + '%');
      requestAnimationFrame(loop);
    }
    loop();
  }

  /* ---- project card tilt + glow follow ---- */
  $$('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      card.style.setProperty('--mx', x + '%');
      card.style.setProperty('--my', y + '%');
      const rx = (y - 50) / -16;
      const ry = (x - 50) / 16;
      card.style.transform = `translateY(-4px) perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ---- hero portrait parallax ---- */
  const portrait = $('#hero-portrait');
  if (portrait && !prefersReduced) {
    portrait.parentElement.addEventListener('mousemove', (e) => {
      const r = portrait.getBoundingClientRect();
      const dx = ((e.clientX - r.left - r.width / 2) / r.width) * 8;
      const dy = ((e.clientY - r.top - r.height / 2) / r.height) * 8;
      portrait.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    portrait.parentElement.addEventListener('mouseleave', () => {
      portrait.style.transform = '';
    });
  }

  /* ---- circuit svg background ---- */
  (function drawCircuit() {
    const svg = $('#bg-circuit');
    if (!svg) return;
    const ns = 'http://www.w3.org/2000/svg';
    function build() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      svg.innerHTML = '';
      const cell = 64;
      const cols = Math.ceil(w / cell);
      const rows = Math.ceil(h / cell);
      // generate ~14 paths
      const paths = 14;
      for (let p = 0; p < paths; p++) {
        let x = Math.floor(Math.random() * cols) * cell;
        let y = Math.floor(Math.random() * rows) * cell;
        let d = `M ${x} ${y}`;
        const segs = 5 + Math.floor(Math.random() * 5);
        for (let s = 0; s < segs; s++) {
          const horiz = Math.random() < 0.5;
          const step = (1 + Math.floor(Math.random() * 4)) * cell * (Math.random() < 0.5 ? -1 : 1);
          if (horiz) x = Math.max(0, Math.min(w, x + step));
          else y = Math.max(0, Math.min(h, y + step));
          d += ` L ${x} ${y}`;
        }
        const path = document.createElementNS(ns, 'path');
        path.setAttribute('d', d);
        path.style.animationDelay = `-${Math.random() * 14}s`;
        svg.appendChild(path);
        // node at end
        const node = document.createElementNS(ns, 'circle');
        node.setAttribute('class', 'node');
        node.setAttribute('cx', x); node.setAttribute('cy', y); node.setAttribute('r', 2);
        svg.appendChild(node);
      }
    }
    build();
    let resizeT;
    window.addEventListener('resize', () => {
      clearTimeout(resizeT);
      resizeT = setTimeout(build, 250);
    });
  })();

  /* ---- project / blog filters ---- */
  $$('.filters').forEach(group => {
    const targetSel = group.dataset.target;
    if (!targetSel) return;
    const items = $$(targetSel);
    group.addEventListener('click', (e) => {
      const chip = e.target.closest('.filter-chip');
      if (!chip) return;
      const tag = chip.dataset.filter;
      $$('.filter-chip', group).forEach(c => c.classList.toggle('is-active', c === chip));
      items.forEach(item => {
        const tags = (item.dataset.tags || '').split(/\s+/);
        const show = tag === 'all' || tags.includes(tag);
        item.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* ---- expose to tweaks ---- */
  window.__site = {
    setTheme(theme) {
      document.body.setAttribute('data-theme', theme);
      try { localStorage.setItem('sk:theme', theme); } catch (e) {}
    },
    setGrid(on) {
      document.querySelector('.bg__grid').style.display = on ? '' : 'none';
      try { localStorage.setItem('sk:grid', on ? '1' : '0'); } catch (e) {}
    },
    setCircuit(on) {
      document.querySelector('.bg__circuit').style.display = on ? '' : 'none';
      try { localStorage.setItem('sk:circuit', on ? '1' : '0'); } catch (e) {}
    },
    setAurora(on) {
      document.querySelector('.bg__aurora').style.display = on ? '' : 'none';
      try { localStorage.setItem('sk:aurora', on ? '1' : '0'); } catch (e) {}
    },
    getSaved() {
      try {
        return {
          theme: localStorage.getItem('sk:theme'),
          grid: localStorage.getItem('sk:grid'),
          circuit: localStorage.getItem('sk:circuit'),
          aurora: localStorage.getItem('sk:aurora'),
        };
      } catch (e) { return {}; }
    },
  };

  /* hydrate from saved tweaks on load (before tweaks panel mounts) */
  try {
    const saved = window.__site.getSaved();
    if (saved.theme) document.body.setAttribute('data-theme', saved.theme);
    if (saved.grid === '0') document.querySelector('.bg__grid').style.display = 'none';
    if (saved.circuit === '0') document.querySelector('.bg__circuit').style.display = 'none';
    if (saved.aurora === '0') document.querySelector('.bg__aurora').style.display = 'none';
  } catch (e) {}
})();
