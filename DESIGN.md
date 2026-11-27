# Portfolio — Design System & Architecture Document (v2.3)

This document defines the visual identity, design tokens, components, and motion rules for the portfolio (`bretmuchoni.dev`). It pairs a pop-art / 90s tactical UI aesthetic with restrained neutral surfaces, legible typography, and high-contrast accessibility.

---

## 1. Design Philosophy

* **Restrained high-contrast surfaces:** Content sits inside crisp `2px` bordered `.window-card` panels with neutral offset shadows (`4px 4px 0`). High-chroma `--magenta` is reserved for primary actions, hero/brand accents, and hover states rather than competing across every card and tag.
* **Selective textures:** Subtle halftone Ben-Day dots (`18px 18px`) anchor the canvas background, and light CRT scanlines overlay `.preview-frame` containers at rest, clearing smoothly on hover.
* **Plain, grounded copy:** Navigation, headings, card titles, and footer links use direct, sentence-case language without sci-fi/military jargon, numbered nav prefixes, or footer badge clutter.
* **Tactile, user-responsive motion:** Route transitions use the mechanical shutter curtain, headings decrypt cleanly on load, and buttons give immediate press-release feedback while respecting `prefers-reduced-motion`.

---

## 2. Color Palette & Design Tokens (`css/tokens.css`)

### 2.1 Core Palette
| Token | Hex Value | Role / Usage |
| :--- | :--- | :--- |
| `--ink` | `#0d0d12` | Base dark canvas background |
| `--paper` | `#f4f2e8` | Base light canvas background & dark-mode primary text |
| `--magenta` | `#ff2e88` | Primary accent — hero display, primary CTAs, hover shadows |
| `--magenta-hover` | `#e02377` | Primary CTA hover fill (light mode) |
| `--cyan` | `#00e5ff` | Secondary accent — dark-mode links, focus rings, footer button shadows |
| `--acid-yellow` | `#f5ff00` | Single-instance signal — live `.beacon-dot`, portrait/collab corner tags |
| `--panel-black` | `#111114` | Window titlebars, footer background, light-mode borders |
| `--panel-surface` | `#16161c` | Dark panel background |
| `--panel-white` | `#ffffff` | Light panel background |

### 2.2 Dark Mode vs. Light Mode Tokens
| Property | Dark Mode | Light Mode (Default) |
| :--- | :--- | :--- |
| Canvas Background | `#0d0d12` | `#f4f2e8` |
| Panel Background | `#16161c` | `#ffffff` |
| Panel Border | `2px solid #f4f2e8` | `2px solid #111114` |
| Primary Text | `#f4f2e8` | `#111114` |
| Secondary Text | `#b4b4c2` | `#42424d` |
| Muted Text | `#8a8a99` | `#5c5c69` |
| Accent Link Text | `#00e5ff` | `#006677` |
| Card Offset Shadow | `4px 4px 0 rgba(244, 242, 232, 0.22)` | `4px 4px 0 #111114` |
| Halftone Dot Tone | `rgba(244, 242, 232, 0.08)` | `rgba(17, 17, 20, 0.06)` |

---

## 3. Typography (`css/base.css`)

* **Display Face:** `Bungee` (weight `400`). Used for `.hero-headline` (solid `--magenta` with `3px 3px 0 var(--cyan)` shadow in dark mode; `#111114` with `3px 3px 0 var(--magenta)` in light mode) and `.section-title`.
* **Body / UI Face:** `Instrument Sans` (weights `400`, `500`, `600`). Used for body copy, card descriptions, and form inputs (`max-width: 64ch`, `line-height: 1.6`).
* **Code / Tags / Meta Face:** `JetBrains Mono` (weights `400`, `500`, `tabular-nums`). Used for navigation links, buttons, `.sticker-badge` tags, code blocks, and timestamps.

---

## 4. UI Components & Layout Patterns (`css/components.css`)

* **HUD Navbar (`.hud-navbar`):** Fixed `60px` header with the `.hud-brand-mark` (`B` tile), plain links (`Home`, `Projects`, `About`, `Contact`, `Blog`), and `.hud-theme-toggle` (`Light` / `Dark`).
* **Window Frame Cards (`.window-card`):** `2px` bordered panels with a dark `.window-header`, 3 square action dots (`.action-dot-close`, `.action-dot-min`, `.action-dot-max`), and neutral offset shadows (`6px 6px 0 var(--magenta)` on interactive hover).
* **Chamfered Callout Panels (`.chamfer-panel-wrap` / `.chamfer-panel`):** `12px–14px` 45-degree clipped top-right corner reserved for case-study highlight callouts.
* **Scanline Preview Frames (`.preview-frame`):** Media containers with a subtle `3px` repeating scanline overlay (`::after`) that fades to `opacity: 0` on hover.
* **Sticker Badges (`.sticker-badge`):** Neutral ink/paper `JetBrains Mono` tags with alternating `±1.5deg` rotation that straighten to `0deg` on hover.
* **Portrait Frame (`.profile-tactical-frame`):** `3px` bordered frame with `8px 8px 0` offset shadow and `.frame-corner-tag` labels (`Bret Muchoni`, `Harare, ZW`), paired with `.status-pill` and `.beacon-dot`.
* **Collaboration Panel (`.tactical-collab-panel`):** `3px` bordered CTA block with a `Collaboration` top tab (`::before`).
* **Tactile Buttons (`.btn-tactical`):** Square-edged `44px` (`36px` `.btn-tactical-sm`) solid-fill buttons with hard offset shadows and mechanical press translation (`2px, 2px`).
* **Dark Terminal Footer (`.hud-footer`):** Permanently dark (`#111114`) footer with `44px` `.footer-social-btn` links (`GitHub`, `LinkedIn`, `Email`, `X`), plain page links, and clean copyright.

---

## 5. Motion Catalog (`css/animations.css`, `js/script.js`)

| Trigger | Name | Duration | Behavior |
| :--- | :--- | :--- | :--- |
| Route change | `tactical-shutter` | `80ms + 70ms` | Dual-blade shutter closes (`SECTOR_SYNC // TRANSMITTING...`), swaps DOM, opens into `tactical-slam-in` (`220ms`). |
| Page load / Route | `hacker-flip-3d` | `240–360ms` | `.hero-headline`, `.section-title`, and `.window-title` flip in through deterministic glyph slots. |
| Click | `press-release-spring` | `240ms` | `.btn-spring-recoil` mechanical dip and recoil on `.btn-tactical`, `.hud-theme-toggle`, and `.footer-social-btn`. |
| Hover (brand) | `chromatic-slice` | `180ms steps(2)` | RGB-split slice effect on `.hud-brand-mark:hover`. |
| Hover (media) | `scanline-clear` | `200ms linear` | `.preview-frame::after` scanline overlay fades to `opacity: 0`. |

All animations and transitions are disabled when `prefers-reduced-motion: reduce` is active.

---

## 6. Directory Structure

```text
portfolio/
├── index.html                    # App shell, shutter overlay, and dark footer
├── DESIGN.md                     # This specification document
├── components/
│   └── navbar.html               # Fixed HUD navigation bar
├── pages/
│   ├── home.html                 # Hero, capabilities, featured projects, collaboration CTA
│   ├── projects.html             # Project catalog grid
│   ├── about.html                # Profile, experience, tools, and education
│   ├── contact.html              # Contact details and message form
│   └── project-template.html     # Dynamic case-study template
├── css/
│   ├── tokens.css                # Palette, typography, shadows, theme variables
│   ├── base.css                  # Halftone canvas, typography scale, code blocks
│   ├── components.css            # Navbar, window cards, chamfer panels, buttons, footer
│   ├── animations.css            # Shutter, hacker flip, spring recoil, chromatic slice
│   └── style.css                 # Main stylesheet entry and Bootstrap overrides
├── js/
│   ├── script.js                 # SPA router, theme toggle, HyperFramesTacticalMotion
│   ├── projects-data.js          # Project case-study data
│   ├── testimonials-data.js      # Collaborator testimonials array
│   └── contact.js                # Contact form validation and submission
└── assets/                       # Portrait, project previews, Win95 cursors, CV PDF
```
