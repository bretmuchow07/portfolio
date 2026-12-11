# Experiments

## Experiment Cards

### EXP-001 — Real Formspree Contact Flow
* **Hypothesis:** We believe recruiter outreach completion and reply reliability will reach 100% of valid submissions if `js/contact.js` posts directly to Formspree (`https://formspree.io/f/xdkdpqzz`) with clear success/error recovery instead of simulating submission.
* **Type:** Production fix + validation check
* **Primary metric & threshold (pre-committed):** 0 dropped submissions; HTTP 200 JSON response from Formspree on test submit.
* **Guardrail metric:** Zero console errors or duplicate submit listeners across SPA route changes.
* **Decision rule (pivot / persevere / iterate):** If Formspree returns non-2xx or CORS issues, verify Formspree dashboard settings and surface direct `mailto:bmuchow07@gmail.com` fallback (already rendered in error state).
* **Result & verdict:** Shipped in `js/contact.js`; pending live manual Formspree test in browser.

### EXP-002 — Commercial / NDA Case Studies in Featured Grid & Catalog
* **Hypothesis:** We believe engineering leads and recruiters evaluating `.NET` / backend fit will spend more time on case studies and convert to CV downloads or contact inquiries if `CoLT Training Platform` and the anonymized `Enterprise Loan Management Platform (NDA)` appear alongside public builds.
* **Type:** Content & IA restructure
* **Primary metric & threshold (pre-committed):** Click-through from `#home` / `#projects` to NDA case studies and CV/Contact actions.
* **Guardrail metric:** 0 NDA leaks (no client names, regulator acronyms, internal URLs, or proprietary secrets) and 0 dead `#` buttons.
* **Decision rule (pivot / persevere / iterate):** Persevere if recruiters ask technical walkthrough questions in interviews; iterate if NDA summaries feel too dense to scan in 30 seconds.
* **Result & verdict:** Shipped across `pages/home.html`, `pages/projects.html`, and `js/projects-data.js`.

### EXP-003 — CV-Aligned Experience & Credentials on About Page
* **Hypothesis:** We believe candidate trust during recruiter screening will improve if `#about` aligns with `assets/bret-muchoni.pdf` (`2+ Commercial years`, `Software Developer at wCyber Solutions`, `EXPERIENCE.LOG`, MSU BSc Hons, Microsoft C#, ML Python, YYAS 2021) and places personal interests below work history.
* **Type:** Trust & consistency fix
* **Primary metric & threshold (pre-committed):** Zero title/timeline contradictions between `#about` and `assets/bret-muchoni.pdf`.
* **Guardrail metric:** Preserve Bret's grounded, personal voice in `ABOUT_BRET.TXT` and `INTERESTS.INI`.
* **Decision rule (pivot / persevere / iterate):** Persevere once CV PDF (`kelvin@wycber.net` typo noted separately) and site match cleanly.
* **Result & verdict:** Shipped in `pages/about.html`.

## Experiment Backlog
| Idea | ICE (impact/confidence/ease) | Status |
|---|---|---|
| Replace `simulateFormSubmission()` with live Formspree `fetch` + double-bind guard | 10 / 10 / 9 | done |
| Surface 2 NDA-safe `.NET 10` case studies (`CoLT` + `Enterprise Loan Platform`) in 2×2 home grid & 7-card catalog | 9 / 9 / 8 | done |
| Remove all dead `#` buttons (`Shona Wordle`, `CoLT`) and show `.status-pill` NDA/private repo notes | 9 / 10 / 9 | done |
| Align `#about` role title, commercial timeline, MSU/YYAS/freeCodeCamp credentials with CV | 9 / 9 / 9 | done |
| Add `updateDocumentTitle()`, HTML fragment cache, image `loading`/`fetchpriority`, and `heroIcon` fallback | 7 / 9 / 9 | done |
| Update `DementiaCare` case study so shipped `flutter_tts` and `fl_chart` aren't listed as "Planned" | 7 / 10 / 10 | done |
| Collect 2–3 real collaborator testimonials from wCyber colleagues/peers into `js/testimonials-data.js` | 8 / 7 / 6 | pending (Bret) |
| Capture clean dark-theme screenshots for `DementiaCare`, `Bret's Blog`, and `Shona Wordle` cards | 7 / 8 / 7 | pending (Bret) |
| Fix typo in `assets/bret-muchoni.pdf` reference email (`kelvin@wycber.net` -> `wcyber.net`) | 8 / 10 / 9 | pending (Bret — PDF source) |
