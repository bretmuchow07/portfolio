# Product & Phase 9 Review

## Vision
`bretmuchoni.dev` gives hiring managers, technical recruiters, and engineering leads a fast, honest, and memorable 60-second walkthrough of Bret Muchoni's production `.NET 10`, `React / Next.js`, `Flutter`, and open-source engineering work—staying faithful to its Retro Digital Neo-Brutalist (v2.4) identity and ending effortlessly in CV access or direct outreach.

## MVP Definition
* **Scope:** Static HTML/CSS/JS hash-routed SPA (`#home`, `#projects`, `#about`, `#contact`, and 7 `#project-*` case-study routes) with live Formspree contact submission and downloadable CV PDF.
* **Deliberately excludes:** Fabricated metrics, invented testimonials, LinkedIn-style "Open to Work" hero banners, OS desktop cosplay, and any proprietary/client-identifying NDA details.

## Phase 9 — Cold Recruiter Walkthrough (`steve-jobs-design-review`)
* **The One Thing:** Prove within 60 seconds that Bret ships real production software across backend (`.NET 10` / `SQL Server`), web (`React` / `Next.js`), and mobile (`Flutter`), and make reaching him effortless.
* **Steps to Core Value:**
  1. Land on `#home` -> read grounded hero + `CAPABILITIES.SYS` + 2×2 featured grid (2 public + 2 commercial NDA `.NET 10` systems). *(~15s)*
  2. Click a case study or `#projects` -> scan problem, owned engineering contributions, and stack. *(~25s)*
  3. Open `#about` or click `Download CV (PDF)` / `Get in touch` -> verify `wCyber Solutions` timeline & MSU/Microsoft credentials, then submit Formspree message. *(~20s)*
* **Verdict:** **INSANELY BETTER — SHIP-READY** (once manual Formspree test & remaining PDF/screenshot polish items in Outcome Roadmap are checked).
* **Cut List Applied:**
  * Cut `simulateFormSubmission()` fake delay & 10% random error generator (`js/contact.js`).
  * Cut dead `url: "#"` buttons (`Shona Wordle` source link, `CoLT` internal link).
  * Cut contradictory `4+ Years experience` / `Junior Developer` mismatch in `pages/about.html`.
  * Cut already-shipped `Text-to-speech` and `Mood trend visualizations` from `DementiaCare` "Planned additions".
  * Cut stray duplicate `</div>` in `index.html` footer.
* **Back-of-the-Fence Audit:**
  * Empty/error states: Contact form shows accessible inline validation, character counter reset, and real recovery email fallback (`bmuchow07@gmail.com`).
  * Image failure: `DementiaCare` external GitHub attachment now falls back cleanly to `.preview-frame` icon view if blocked or offline.
  * 404/invalid hash: `PortfolioUtils.showError` renders clean retro `Notice` window card with `Back to home`.
  * Dynamic `<title>`: Updates per route and project case study for browser tabs and bookmarks.

## Outcome Roadmap
| Outcome / problem | Job served | Priority | Status |
|---|---|---|---|
| Fix broken contact submission (`js/contact.js` Formspree integration) | Functional outreach | P0 | done |
| Surface NDA-safe commercial `.NET 10` case studies (`CoLT` + `Enterprise Loan Platform`) | Functional + Emotional proof | P0 | done |
| Remove all dead `#` buttons and add honest `.status-pill` NDA/private repo disclosures | Emotional trust | P0 | done |
| Align `#about` timeline, role title, and MSU/YYAS/freeCodeCamp credentials with CV | Social + Emotional trust | P0 | done |
| Upgrade `js/projects-data.js` case studies (Problem -> Ownership -> Architecture) & fix `DementiaCare` shipped items | Little Hire evaluation | P1 | done |
| Add route `<title>` sync, HTML fragment cache, image `fetchpriority`/`loading`, and fallback icon handler | Perceived speed & reliability | P1 | done |
| Fix `kelvin@wycber.net` typo in `assets/bret-muchoni.pdf` source file | Recruiter reference check | P1 | pending (Bret) |
| Verify live Formspree submission to `bmuchow07@gmail.com` in browser | Functional outreach | P0 | pending (Bret) |
| Add 2–3 real collaborator quotes to `js/testimonials-data.js` | Social proof | P2 | pending (Bret) |
| Add local screenshots for `DementiaCare`, `Bret's Blog`, and `Shona Wordle` cards | Visual polish | P2 | pending (Bret) |
