# Portfolio — Design System & Architecture Document (v2.4)

This document defines the visual identity, design tokens, components, and motion rules for the portfolio (`bretmuchoni.dev`).

**Direction (v2.4): Retro Digital Neo-Brutalism** (*Retro Internet Brutalism — with a tactical Y2K edge*).
Rather than simulating a legacy operating system desktop, the portfolio uses a contemporary neo-brutalist foundation infused with the visual grammar of early-2000s websites and desktop application interfaces: classic window framing, physical bevels, compact metadata density, chunky web navigation, and expressive retro-web graphics.

### Visual Balance Guideline
These proportions serve as creative direction across any page or component composition:
* **55% Contemporary Neo-Brutalist Structure:** Crisp `2px` borders, `4px 4px 0` hard offset shadows, restrained neutral surfaces, clean grid discipline, and legible modern typography.
* **30% Y2K / Early-Internet Visual Language:** Application titlebars, inset toolbars, status bars, raised/recessed bevels, chunky rectangular tabs, and retro graphic stickers/arrows.
* **15% Tactical & Technical Details:** Monospace telemetry, `SECTOR_SYNC` shutter transitions, scanline overlays, crosshair markers, and single-instance `--acid-yellow` live indicators.

> **Core Constraint:** No OS desktop simulation (no wallpaper/taskbar/draggable desktop shell), no new color palette, and no forced skeuomorphic Windows imitation.

---

## 1. Design Philosophy

* **Restrained high-contrast surfaces:** Content sits inside crisp `2px` bordered `.window-card` panels with neutral offset shadows (`4px 4px 0`). High-chroma `--magenta` is reserved for primary actions, hero/brand accents, and hover states rather than competing across every card and tag.
* **Application framing without OS cosplay:** Cards and media viewers borrow classic software affordances—distinctive titlebars, square window controls, inset toolbars, thin divider rules, and bottom status bars—while remaining fast, responsive web components.
* **Two-tier tactile depth:** Primary actions keep flat `2px` borders with hard offset shadows (`.btn-tactical`), while secondary chrome (toolbar buttons, tabs, small controls, recessed panels) uses classic raised and recessed 3D bevels with square corners.
* **Intentional information density:** Favor compact, scannable compositions over empty modern whitespace—pairing content with compact metadata labels, technology tags, contextual toolbars, and miniature status indicators without sacrificing readability.
* **Selective textures:** Subtle halftone Ben-Day dots (`18px 18px`) anchor the canvas background, light CRT scanlines overlay `.preview-frame` containers at rest (clearing smoothly on hover), and subtle Bayer dithering / pixel patterns add surface grain where appropriate.
* **Plain, grounded copy:** Navigation, headings, card titles, and footer links use direct, sentence-case language without sci-fi/military jargon or numbered nav prefixes. Decorative labels and numbers act as visual punctuation, not navigation clutter.
* **Tactile, user-responsive motion:** Route transitions use the mechanical shutter curtain, headings decrypt cleanly on load, and buttons give immediate press-release feedback while respecting `prefers-reduced-motion`.

---

## 2. Color Palette & Design Tokens (`css/tokens.css`)

### 2.1 Core Palette (Unchanged)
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

### 2.3 Physical Bevel Tokens (v2.4 Addition)
Used on toolbar controls, chunky tabs, inset wells, and selected interactive sub-panels (never replacing `.btn-tactical` for primary CTAs). Square corners (`border-radius: 0`) are mandatory.

| Token | Purpose | Treatment |
| :--- | :--- | :--- |
| `--bevel-highlight` | Upper & left lit edges | Crisp light edge (`rgba(244, 242, 232, 0.24)` dark / `#ffffff` on tinted light surfaces) |
| `--bevel-shadow` | Lower & right shaded edges | Crisp dark edge (`#050507` dark / `rgba(17, 17, 20, 0.35)` light) |
| `--bevel-raised` | Default raised control / tab | Top/left `--bevel-highlight`, bottom/right `--bevel-shadow` |
| `--bevel-recessed` | Pressed state / inset toolbar or status well | Inverted: top/left `--bevel-shadow`, bottom/right `--bevel-highlight`, slightly inset surface |

---

## 3. Typography (`css/base.css`)

* **Display Face:** `Bungee` (weight `400`). Used for `.hero-headline` (solid `--magenta` with `3px 3px 0 var(--cyan)` shadow in dark mode; `#111114` with `3px 3px 0 var(--magenta)` in light mode) and `.section-title`.
* **Body / UI Face:** `Instrument Sans` (weights `400`, `500`, `600`). Used for body copy, card descriptions, and form inputs (`max-width: 64ch`, `line-height: 1.6`).
* **Code / Tags / Meta Face:** `JetBrains Mono` (weights `400`, `500`, `tabular-nums`). Used for navigation links, buttons, `.sticker-badge` tags, compact metadata, toolbar labels, status bars, code blocks, and timestamps.

---

## 4. UI Components & Evolution (`css/components.css`)

### 4.1 Component Evolution Matrix (v2.3 → v2.4)
| Component | v2.3 Baseline | v2.4 Evolution |
| :--- | :--- | :--- |
| `.hud-navbar` | Fixed `60px` bar with `.hud-brand-mark` (`B` tile), plain links, and `.hud-theme-toggle`. | **Retro browser toolbar treatment:** Compact utility bar styling, thin separator rules, raised/recessed toggle controls, and small arrow/active indicators. |
| `.window-card` | `2px` bordered panel with `4px 4px 0` offset shadow (`6px 6px 0 var(--magenta)` on interactive hover). | **Application-style window framing:** Three-tier chrome discipline—**Header only** for simple content windows; **Header + Statusbar** for showcase/project cards; **Header + Toolbar (+ Statusbar)** only when `.window-toolbar` holds real interactive controls (tabs, filters, view toggles). |
| `.window-header` | Dark `#111114` titlebar with `.window-title` and 3 square `.action-dot` controls. | **Classic titlebar with controls:** Crisp square window controls (`.action-dot-close`, `.action-dot-min`, `.action-dot-max`), contextual micro-icons, and executable/module-style titles (e.g. `PROJECT_VIEWER.EXE`). |
| `.btn-tactical` | Square-edged `44px` (`36px` `.btn-tactical-sm`) solid-fill CTA with hard offset shadow and `2px, 2px` press. | **Primary CTA preserved; secondary bevel sibling added:** Keep `.btn-tactical` as the primary CTA; introduce raised/recessed bevel buttons for toolbars, filters, and inline controls that physically sink on `:active`. |
| `.sticker-badge` | Neutral ink/paper `JetBrains Mono` tags with alternating `±1.5deg` rotation. | **Retro web badges & graphic stickers:** Expanded with compact Y2K-style micro-badges, starburst stickers, pixel arrows, and crosshair markers (keeping `--acid-yellow` single-instance discipline). |
| `.preview-frame` | Media container with `3px` repeating scanlines (`::after`) clearing on hover. | **Old-school media viewer framing:** Framed with subtle inset bevel/border details, optional caption/resolution status strip, and scanlines clearing on hover. |
| `.profile-tactical-frame` | `3px` bordered frame with `8px 8px 0` shadow, `.frame-corner-tag` labels, `.status-pill`, and `.beacon-dot`. | **Editorial portrait with graphic annotations:** Enhanced with corner crosshair markers, halftone/pixel accents, and compact technical callouts. |
| `.tactical-collab-panel` | `3px` bordered CTA block with a `Collaboration` top tab (`::before`). | **Retro dialog / callout composition:** Styled as an assertive early-web dialog/alert panel with titlebar or tab chrome and dense action metadata. |
| `.hud-footer` | Permanently dark (`#111114`) footer with `44px` `.footer-social-btn` links and plain page links. | **Compact classic web footer:** Tighter information density with underlined text links, double-line separators, and clean colophon/status metadata. |

### 4.2 New Navigation & Graphic Patterns (v2.4)
* **Chunky Rectangular Tabs:** Square-cornered category/timeline/skills tabs with raised bevels at rest and inverted high-contrast fill (or recessed active state) when selected.
* **Old-School Web Navigation Details:** Double-line separators, small pixel arrow indicators (`►`, `↗`), and underlined text links in body/footer contexts.
* **Retro Graphic Details:** Starburst stickers, pixel arrows, crosshair markers (`+`), subtle animated GIF-style SVG graphics, numbered graphic labels (purely decorative/editorial, never nav prefixes), halftone circles, dotted separators, and oversized decorative punctuation.
* **Chamfered Callout Panels (`.chamfer-panel-wrap` / `.chamfer-panel`):** `12px–14px` 45-degree clipped top-right corner preserved for case-study highlight callouts, enriched with corner annotations and dotted rules.

---

## 5. Updated Visual Vocabulary (v2.4)

| Category | Additions |
| :--- | :--- |
| **Framing** | Application titlebars, inset toolbars, bottom status bars, thin divider rules |
| **Surfaces** | Raised bevels (`--bevel-raised`), recessed bevels (`--bevel-recessed`), subtle surface highlights |
| **Navigation** | Chunky rectangular tabs, inverted active states, pixel arrow indicators, underlined links |
| **Graphics** | Starburst stickers, pixel arrows, crosshair markers, halftone circles, oversized punctuation |
| **Typography** | Compact `JetBrains Mono` metadata, underlined links, miniature status labels |
| **Texture** | Halftone Ben-Day dots, CRT scanlines, subtle Bayer dithering, pixel patterns |
| **Interaction** | Physically sinking `:active` bevels, selected tab inversions, `tactical-shutter` transitions |
| **Composition** | Higher intentional information density, overlapping panels, compact multi-signal cards |

---

## 6. Motion Catalog (`css/animations.css`, `js/script.js`)

| Trigger | Name | Duration | Behavior |
| :--- | :--- | :--- | :--- |
| Route change | `tactical-shutter` | `80ms + 70ms` | Dual-blade shutter closes (`SECTOR_SYNC // TRANSMITTING...`), swaps DOM, opens into `tactical-slam-in` (`220ms`). |
| Page load / Route | `hacker-flip-3d` | `240–360ms` | `.hero-headline`, `.section-title`, and `.window-title` flip in through deterministic glyph slots. |
| Click | `press-release-spring` | `240ms` | `.btn-spring-recoil` mechanical dip and recoil on `.btn-tactical`, `.hud-theme-toggle`, and `.footer-social-btn`. |
| Hover (brand) | `chromatic-slice` | `180ms steps(2)` | RGB-split slice effect on `.hud-brand-mark:hover`. |
| Hover (media) | `scanline-clear` | `200ms linear` | `.preview-frame::after` scanline overlay fades to `opacity: 0`. |

All animations and transitions are disabled or paused when `prefers-reduced-motion: reduce` is active.

---

## 7. Directory Structure

```text
portfolio/
├── index.html                    # App shell, shutter overlay, and dark footer
├── DESIGN.md                     # This specification document (v2.4)
├── components/
│   └── navbar.html               # Fixed HUD navigation bar
├── pages/
│   ├── home.html                 # Hero, capabilities, featured projects, collaboration CTA
│   ├── projects.html             # Project catalog grid
│   ├── about.html                # Profile, experience, tools, and education
│   ├── contact.html              # Contact details and message form
│   └── project-template.html     # Dynamic case-study template
├── css/
│   ├── tokens.css                # Palette, typography, shadows, bevels, theme variables
│   ├── base.css                  # Halftone canvas, typography scale, code blocks
│   ├── components.css            # Navbar, window cards, chamfer panels, bevels, buttons, footer
│   ├── animations.css            # Shutter, hacker flip, spring recoil, chromatic slice
│   └── style.css                 # Main stylesheet entry and Bootstrap overrides
├── js/
│   ├── script.js                 # SPA router, theme toggle, HyperFramesTacticalMotion
│   ├── projects-data.js          # Project case-study data
│   ├── testimonials-data.js      # Collaborator testimonials array
│   └── contact.js                # Contact form validation and submission
└── assets/                       # Portrait, project previews, Win95 cursors, CV PDF
```
