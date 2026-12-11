# Design System & UX Audit

> **Theme Preservation Rule:** Visual identity, color palette, typography (`Bungee`, `Instrument Sans`, `JetBrains Mono`), `2px` borders, hard offset shadows, bevels, and textures remain strictly governed by the root [DESIGN.md](../DESIGN.md) (v2.4 — Retro Digital Neo-Brutalist). Phase 4 (`refactoring-ui`) was skipped by user direction so visual styling stays untouched while UX, feedback, content, and performance issues are resolved.

## Design Direction
Retro Digital Neo-Brutalist portfolio (`bretmuchoni.dev`) pairing classic window framing (`.window-card`, `.window-header`, `.window-statusbar`, `.btn-bevel`, `.retro-tabs`) with direct, grounded software engineering case studies.

## Typography
* Display: `Bungee` (`.hero-headline`, `.section-title`)
* Body: `Instrument Sans` (`max-width: 64ch`, `line-height: 1.6`)
* Mono / Tags / Chrome: `JetBrains Mono` (`.sticker-badge`, `.window-title`, `.window-statusbar`, `.btn-tactical`, `.retro-tab`)

## Tokens
Governed by `css/tokens.css` and root `DESIGN.md` (v2.4) — unchanged (`--ink`, `--paper`, `--magenta`, `--cyan`, `--acid-yellow`, `--bevel-raised`, `--bevel-recessed`).

## Components
| Component | Decision | Status |
|---|---|---|
| `.window-card` / `.window-statusbar` | Preserved v2.4 framing; extended project catalog to 7 cards including `Commercial / NDA` badges | done |
| `.retro-tabs` (Projects) | Added `Commercial / NDA` filter tab (`data-filter="nda"`) alongside `Web Apps`, `Packages`, `Mobile` | done |
| `#project-links` (Project Template) | Filter out invalid `#` links; render `.status-pill` lock badge when `data.statusNote` is set | done |
| `#project-hero-container` | Added automatic `error` fallback to `data.heroIcon` so external preview images never render broken | done |

## UX Audit Findings (Phases 2, 3, 8)
| Issue | Heuristic | Severity (0-4) | Fix | Status |
|---|---|---|---|---|
| `js/contact.js` intercepted submit with `simulateFormSubmission()` (fake 2s delay + 10% random failure, never sent email) | Visibility of System Status / Gulf of Evaluation | 4 | Replaced with real `fetch` POST to Formspree `https://formspree.io/f/xdkdpqzz`, honest success/error recovery, and double-bind guard | done |
| Commercial `.NET 10` / NDA work (`CoLT`, enterprise lending) missing from `#projects` and `#home` | Match Between System & Real World / Discoverability | 4 | Added `CoLT Training Platform` and `Enterprise Loan Management Platform` (strictly NDA-sanitized) to `#home` 2×2 grid and `#projects` catalog | done |
| Dead `url: "#"` buttons on `Shona Wordle` ("View source") and `CoLT` ("Internal project") | Norman Signifiers / Error Prevention | 3 | Removed all `#` links; replaced with real `.status-pill` NDA/private-repo disclosures via `data.statusNote` | done |
| `about.html` showed `4+ Years experience` above `Junior Developer` while CV says `Software Developer`, lacked Experience timeline, and ranked `INTERESTS.INI` above work/tools | Consistency & Standards / Hierarchy | 3 | Standardized to `2+ Commercial years` / `Software Developer`, added `EXPERIENCE.LOG` and `EDUCATION_&_CREDS.TXT` (MSU, Microsoft C#, ML Python, YYAS 2021), moved `INTERESTS.INI` below | done |
| `document.title` stayed static across SPA route transitions; repeat visits re-fetched HTML fragments | Trunk Test / High-Perf Browser | 2 | Added `updateDocumentTitle()` and in-memory `pageCache` (`fetchHtmlCached`) in `js/script.js` | done |
| External `DementiaCare` preview image lacked fallback; home/project images lacked `fetchpriority` / `loading` hints | High-Perf Browser / Graceful Degradation | 2 | Added `fetchpriority="high"` on above-the-fold portrait, `loading="lazy"` on below-fold previews, `decoding="async"`, and `heroIcon` fallback | done |
| Stray closing `</div>` inside `index.html` footer and missing direct CV link in footer | Semantic HTML / Navigation | 1 | Removed stray `</div>` and added `Download CV (PDF)` to footer Pages list | done |
| `Dementia Care Application` listed TTS and mood trend charts under "Planned additions" despite being shipped in `pubspec.yaml` (`flutter_tts`, `fl_chart`) | Accuracy / Trust | 2 | Moved both to `Shipped features` in `js/projects-data.js` and `#projects` card | done |

## Microinteraction Inventory (Phase 5)
| Interaction | Trigger/Rules/Feedback/Loops | Fix | Status |
|---|---|---|---|
| Contact form submit | Trigger: Submit click -> Rules: HTML5 check + focus first invalid -> Feedback: `Sending...` spinner -> Formspree JSON response -> reset + counter reset (`0 / 1000`) or recovery alert with direct email | Replaced fake timeout + 10% random fail with real Formspree fetch, `aria-invalid` updates, and counter reset | done |
| Contact form field validation | Trigger: Blur / Input -> Rules: `checkValidity()` -> Feedback: `.is-valid`/`.is-invalid` + `aria-invalid` | Added `aria-invalid` sync and SPA `_contactBound` guard to prevent duplicate listeners/counters | done |
| Project & Skill filter tabs | Trigger: Tab click -> Rules: `data-filter` match -> Feedback: active inversion + `N PROJECTS` / `N GROUPS` readout | Extended project group with `Commercial / NDA` tab (`7 PROJECTS`) | done |
| Route shutter & card hover | Trigger: Route click / card hover -> Rules: `prefers-reduced-motion` respected -> Feedback: `tactical-shutter` + scanline clear | Preserved existing v2.4 `HyperFramesTacticalMotion` and `RetroSFX` untouched | done |
