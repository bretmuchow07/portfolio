# Improve App Plan

## Context
- **Date started:** 2026-12-11
- **Product:** `bretmuchoni.dev` — static HTML/CSS/JS hash-routed SPA portfolio for Bret Muchoni (Software Developer & BSc Hons Computer Systems Engineering, Harare, Zimbabwe).
- **Target audience & roles:** Hiring managers, recruiters, and engineering leads across flexible full-stack (`.NET` / `React` / `Next.js`), mobile (`Flutter`), and backend roles (remote, local/regional, or contract).
- **Theme constraint:** Strictly preserve the existing **Retro Digital Neo-Brutalist (v2.4)** design system documented in `DESIGN.md` (palette, `Bungee`/`Instrument Sans`/`JetBrains Mono` typography, `2px` borders, hard offset shadows, bevels, halftone/CRT textures). Focus improvements on content, recruiter conversion, trust signals, and UX friction.
- **Confirmed intake facts & codebase verification:**
  - Formspree endpoint `https://formspree.io/f/xdkdpqzz` is live and connected to `bmuchow07@gmail.com`.
  - `CoLT Training Platform` (`.NET 10`, `ASP.NET Core`, `EF Core`, `SQL Server`, `Azure Cosmos DB`, `Azure Functions`) and the anonymized `Enterprise Loan Management Platform (NDA)` (`.NET 10`, `ASP.NET Core`, `EF Core`, `SQL Server`, automated tests) are real wCyber commercial systems Bret actively builds (other unrelated NDA products excluded).
  - `Shona Wordle` (`https://shonawordle.co.zw/`) was built during Bret's short-term internship at wCyber Solutions (Feb–May 2022) in a private wCyber repo; dead `#` source link removed.
  - `Dementia Care Application` (BSc dissertation) already ships `flutter_tts` (Text-to-Speech) and `fl_chart` (mood trends) in `pubspec.yaml`.
  - `Bret's Blog` (`https://blog.bretmuchoni.dev`) runs on `Next.js 15`, `React 19`, `TypeScript`, `OpenNext` on `Cloudflare Workers`, `Drizzle ORM`, and `Cloudflare D1` with an authenticated `@mdxeditor/editor` admin panel.
- **Analytics/feedback baseline:** None formally recorded yet; audit grounded in live codebase, `assets/bret-muchoni.pdf`, and verified local project repositories.

## Phase Status
| Phase | Skill | Status | Artifact | Date |
|---|---|---|---|---|
| 1 | jobs-to-be-done | done | CUSTOMER.md | 2026-12-11 |
| 2 | ux-heuristics | done | DESIGN.md, EXPERIMENTS.md | 2026-12-11 |
| 3 | design-everyday-things | done | DESIGN.md, EXPERIMENTS.md | 2026-12-11 |
| 4 | refactoring-ui | skipped: user requested strictly keeping v2.4 Retro Digital Neo-Brutalist theme (DESIGN.md); CSS untouched | DESIGN.md, EXPERIMENTS.md | 2026-12-11 |
| 5 | microinteractions | done | DESIGN.md, EXPERIMENTS.md | 2026-12-11 |
| 6 | made-to-stick | done | POSITIONING.md, EXPERIMENTS.md | 2026-12-11 |
| 7 | influence-psychology | done | POSITIONING.md, EXPERIMENTS.md | 2026-12-11 |
| 8 | high-perf-browser | done | DESIGN.md, EXPERIMENTS.md | 2026-12-11 |
| 9 | steve-jobs-design-review | done | PRODUCT.md, DESIGN.md, EXPERIMENTS.md | 2026-12-11 |

Statuses: pending · in-progress · awaiting-evidence · done · deferred: <reason> · skipped: <reason>

## Key Decisions
| Date | Phase | Decision | Rationale |
|---|---|---|---|
| 2026-12-11 | Intake | Preserve Retro Digital Neo-Brutalist v2.4 theme strictly; skip Phase 4 visual redesign and leave `css/*` untouched | User explicitly wants to stick to the theme and improve content |
| 2026-12-11 | Intake | Position for flexible software engineering roles across Full-Stack (.NET/React), Mobile (Flutter), and Backend | User wants flexibility and readiness across stack/engagement types |
| 2026-12-11 | Intake | Remove all dead `#` buttons (including Shona Wordle source link) and frame private/NDA projects safely without exposing proprietary code or secrets | Shona Wordle lives in an inaccessible private wCyber repo; commercial work must respect NDA |
| 2026-12-11 | Phase 1 | Keep hero copy grounded and descriptive of what Bret builds rather than LinkedIn-style "Open to Work" banner copy | User feedback: hero should explain what he does, not act as an "open to work" banner |
| 2026-12-11 | Phase 1 | Strictly sanitize NDA commercial loan system as `Enterprise Loan Management Platform` (exclude client names, regulator acronyms, unrelated NDA products, and internal URLs) | Protect wCyber NDA confidentiality while demonstrating real `.NET 10` engineering depth |
| 2026-12-11 | Phase 2-3 | Wire `js/contact.js` directly to live Formspree endpoint `https://formspree.io/f/xdkdpqzz` and remove `simulateFormSubmission()` | User confirmed endpoint is live; broken fake form was a severity-4 blocker |
| 2026-12-11 | Phase 6 | Move `flutter_tts` and `fl_chart` mood trends from Planned Additions to Shipped Features in `Dementia Care Application` | Verified shipped in project `pubspec.yaml` and git history |

## Next Actions
- Carried into [PRODUCT.md](PRODUCT.md) (`## Outcome Roadmap`) and [EXPERIMENTS.md](EXPERIMENTS.md) (`## Experiment Backlog`).
