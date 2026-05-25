# Handoff — Portfolio Theme (Hardware/Circuit Aesthetic)

A drop-in Jekyll theme that rebuilds Saravan Kumar's research portfolio with a hardware/circuit aesthetic: animated background, scroll-reveals, drawing timeline, project tilt cards, terminal-style footer, and a Tweaks panel for switching accent palettes and toggling background layers.

The live source site lives at: `https://lunarlogician007.github.io/website/` (Jekyll, GitHub Pages).

## About these files

The HTML files under `reference/` are **design references** — working static prototypes showing the intended look, animations, and interactions. They are NOT the source you ship. The actual work is integrating the supplied `_layouts/*.html`, `_data/*.yml`, `assets/styles.css`, `assets/script.js`, and `assets/tweaks*.jsx` into the existing Jekyll repository so that **every page on the live site** (homepage + 15 project case studies + 2 blog posts + about page) inherits the new shell automatically.

## Fidelity

**High-fidelity.** Final colors, typography, spacing, animations, and interactions are all in `styles.css` and `script.js`. The developer's job is to wire Jekyll's templating around the supplied markup, not to reinterpret the design.

## What the user wants

> Make the theme uniform across all pages — homepage, projects, blogs, project case studies, and blog posts — with photos pulled from `/assets/images/`.

The cleanest way to achieve this in Jekyll is to update `_layouts/default.html` (or add it if missing) so it owns the shared shell — animated background, nav, footer, scripts — and let every other page extend it. Then `_layouts/project.html` and `_layouts/post.html` wrap content in the article scaffolding. All 17 detail pages plus future ones inherit the theme with **zero per-page changes**.

---

## File map

```
design_handoff_portfolio_theme/
├── README.md                                    ← you are here
├── assets/                                       ← drop these into /assets/ in the Jekyll repo
│   ├── styles.css                                ← all design tokens, animations, components
│   ├── script.js                                 ← scroll reveals, timeline draw, typing,
│   │                                                spotlight, circuit SVG, project tilt,
│   │                                                filter chips, localStorage theme bridge
│   ├── tweaks-panel.jsx                          ← Tweaks panel shell (React)
│   └── tweaks.jsx                                ← portfolio-specific tweak controls
├── _layouts/                                     ← drop these into /_layouts/
│   ├── default.html                              ← master shell (bg + nav + footer + scripts)
│   ├── home.html                                 ← homepage (hero + experience + featured)
│   ├── page.html                                 ← /projects/, /blog/, /about/ index pages
│   ├── project.html                              ← individual project case study
│   └── post.html                                 ← individual blog post
├── sample-pages/                                 ← reference content files showing front-matter shape
│   ├── projects-index.html                       ← becomes /projects/index.html in the repo
│   ├── blog-index.html                           ← becomes /blog/index.html
│   ├── _data/experience.yml                      ← becomes /_data/experience.yml
│   ├── _data/skills.yml                          ← becomes /_data/skills.yml
│   └── _projects/vlsi-design.md                  ← example project markdown w/ all front-matter keys
└── reference/                                    ← standalone HTML previews (DO NOT SHIP)
    ├── index.html, projects.html, blog.html, about.html
    └── project-detail-example.html               ← rendered VLSI case study for visual reference
```

---

## Integration steps

### 1. Drop in the assets

Copy `assets/styles.css`, `assets/script.js`, `assets/tweaks-panel.jsx`, and `assets/tweaks.jsx` into the Jekyll repo's `/assets/` folder. No build step required.

### 2. Install the layouts

Copy `_layouts/default.html`, `home.html`, `page.html`, `project.html`, `post.html` into `/_layouts/`. **Back up any existing files with the same name first** — the supplied `default.html` is meant to fully replace the old one.

### 3. Wire up Jekyll collections

Project case studies are easiest to manage as a custom Jekyll collection. In `_config.yml`:

```yaml
collections:
  projects:
    output: true
    permalink: /projects/:path/

defaults:
  - scope: { path: "", type: "projects" }
    values: { layout: project }
  - scope: { path: "", type: "posts" }
    values: { layout: post }
```

The 15 existing project markdown files probably already live in `_projects/` — they just need their front matter to match the schema in `sample-pages/_projects/vlsi-design.md`. The required keys are `title`, `date`, `tags`; everything else (`excerpt`, `icon`, `cover_image`, `course`, `team`, `tools`) is optional and graceful.

### 4. Wire up the index pages

- Replace (or create) `projects/index.html` with `sample-pages/projects-index.html`.
- Replace `blog/index.html` with `sample-pages/blog-index.html`.
- For the homepage: set `index.md` front matter to `layout: home` (or replace with `index.html` and use the layout directly).
- For `about/index.md`: set `layout: page`, `title: About Me`, `eyebrow: whoami`. The narrative body becomes the markdown content; cards on the right can be inlined as raw HTML in the markdown using the `about-card` markup (see `reference/about.html`).

### 5. Drop in the data files

Copy `sample-pages/_data/experience.yml` and `_data/skills.yml` into `/_data/`. The homepage's timeline and skills section are driven entirely by these files — edit them to update content without touching templates.

### 6. Verify images

The hero photo expects `/assets/images/profile.jpg`. Project case studies expect `cover_image:` paths under `/assets/images/`. The site already has both — verify them at `https://lunarlogician007.github.io/website/assets/images/`. Some filenames contain spaces (`Final chip layout.png`); leave them as-is or rename and update the front matter.

### 7. Test locally

```bash
bundle exec jekyll serve
```

Verify:
- `/` renders the new hero, timeline draws on scroll, featured project grid populated
- `/projects/` shows all 15 with working tag filter
- `/projects/vlsi-design/` (or any case study) shows article styling
- `/blog/` shows both posts with working tag filter
- `/2026/02/14/macos-keil-uvision-setup-guide/` shows article styling
- `/about/` shows narrative + cards
- Tweaks panel toggle (top-right) appears, palette switches all four pages, persists across navigation (localStorage)

### 8. Deploy

Push to GitHub. GitHub Pages will rebuild and serve.

---

## What lives where

### Design tokens — `assets/styles.css`

Custom properties on `:root` and `[data-theme="..."]`:

```css
--bg, --bg-2, --surface, --surface-2     /* surfaces */
--text, --muted, --dim                   /* text */
--accent, --accent-2, --accent-3         /* accent palette */
--grid, --glow                           /* effects */
--border, --border-strong                /* hairlines */
--radius-sm: 8px, --radius: 14px, --radius-lg: 22px
--font-sans: "Space Grotesk", ...
--font-mono: "JetBrains Mono", ...
```

Four themes: `teal` (default), `amber`, `violet`, `ember`. Switching is a single attribute change on `<body>` — handled by Tweaks panel + localStorage.

### Animations — `assets/script.js`

- **Reveal-on-scroll**: any element with `.reveal` fades up when 15% into view. Optional `data-delay="1-5"` staggers it.
- **Typing cycle**: `#hero-cycle` cycles through `silicon / circuits / robots / ASICs / mesh networks / co-bots / real things`.
- **Mouse spotlight**: large soft glow following the cursor at body level. Disabled on touch + reduced-motion.
- **Timeline draw**: `.timeline__progress` height scales with scroll progress through `.timeline`. Each `.timeline__item` lights its dot when its top crosses 55% viewport.
- **Project tilt**: `[data-tilt]` cards rotate slightly toward the cursor + radial glow follows it.
- **Circuit SVG**: 14 randomized paths drawn on load + on resize. `stroke-dasharray` animates ("marching ants").
- **Filter chips**: any `.filters[data-target="..."]` group filters its target elements by matching `data-tags`.
- **Theme persistence**: `window.__site.setTheme(...)` writes to localStorage; every page reads on load.

### Tweaks panel — `assets/tweaks.jsx`

Only loads if React + Babel + `tweaks-panel.jsx` are loaded (already wired in `default.html`). Controls: accent palette (4-way), grid lines toggle, circuit traces toggle, aurora glow toggle. All persisted across pages.

---

## Content notes

- **Project icons**: optional single-glyph emoji in front matter (`icon: "⌬"`). If omitted, no icon renders — that's fine.
- **Cover images**: each case study can declare `cover_image: /assets/images/foo.png`. The layout uses it as the article hero. Missing image silently degrades to just the title.
- **Stat tiles**: write them as raw HTML inside markdown bodies — see `sample-pages/_projects/vlsi-design.md`.
- **Code blocks**: any fenced ``` block renders with the terminal `$ output` corner badge automatically.

---

## Out of scope / things to double-check

- The repo's current `_config.yml` may already have a `projects` collection or different permalinks — don't blindly overwrite, merge.
- The existing nav may include items I didn't account for; only Home / Projects / Blog / About are wired in `default.html`. Add more `nav__link` entries if needed (same pattern).
- Blog posts under `/_posts/` need `layout: post` front matter. Existing posts may use `layout: default` or have no `layout:`; set or override via `_config.yml` defaults (step 3 already does this).
- Reduced-motion is respected — all animations short-circuit via `@media (prefers-reduced-motion)`. Don't strip those guards.

---

## Done criteria

1. Visiting `/` shows the new hero + animated bg + working typing cycle + drawing timeline + featured grid.
2. Visiting `/projects/` shows all 15 with the tag-filter row functioning.
3. Clicking any project opens its case study with the new article styling — no jump back to the old site.
4. `/blog/`, blog posts, and `/about/` all render in the new theme.
5. Toggling Tweaks (palette / background layers) persists across navigation.
6. No console errors. Reduced-motion users get a static, fast site.

If any of those don't work, the bug is almost certainly in `_config.yml` collection setup or in the layout `front matter` cascade — not in the supplied design files.
