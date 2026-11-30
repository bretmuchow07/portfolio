# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

* **Primary:** Hiring managers and engineering leads evaluating full-stack and mobile engineering fit.
* **Secondary:** Freelance/contract clients looking for product and UI builds, and fellow developers/collaborators exploring open-source work and experiments.

## Product Purpose

`bretmuchoni.dev` is the personal software engineering portfolio of Bret Muchoni (Software Developer & Computer Systems Engineer, BSc Hons, based in Harare, Zimbabwe). It showcases shipped web, mobile, and backend projects alongside interactive case studies, technical capabilities, and background—with a successful visit ending in direct outreach via the Contact page/email or downloading Bret's CV (`assets/bret-muchoni.pdf`).

## Positioning

Combines full-stack systems rigor (`C# .NET`, `ASP.NET Core`, `Flutter`, `React`, `PostgreSQL`) with tactile UI craft and distinct visual personality—bridging low-level systems thinking and expressive product interfaces.

## Operating Context

* Evaluated on desktop and mobile browsers by recruiters, engineering leads, clients, and peers.
* Hash-routed single-page web application (`#home`, `#projects`, `#about`, `#contact`, and dynamic project case-study views via `pages/project-template.html`), linking out to `https://blog.bretmuchoni.dev`, GitHub, LinkedIn, X, and email.
* Light mode is the default, with a persistent Light/Dark theme toggle.

## Capabilities and Constraints

* **Confirmed capabilities:** Multi-view hash SPA router (`js/script.js`), data-driven project catalog and case-study pages (`js/projects-data.js`), testimonials data (`js/testimonials-data.js`), contact form validation/submission (`js/contact.js`), Light/Dark theme switching, and downloadable CV PDF.
* **Technical constraints:** Static HTML/CSS/JS architecture using Bootstrap 5 and Font Awesome without a frontend build pipeline.
* **Content constraint:** Project metrics, claims, and testimonials must stay strictly grounded in real shipped work and verified assets.

## Brand Commitments

* **Identity:** `Bret Muchoni` / `bretmuchoni.dev` (`B` brand mark).
* **Voice:** Plain, grounded, sentence-case copy—direct and curiosity-driven without inflated marketing hype or sci-fi/military jargon.
* **Binding visual constraint (from user direction):** Retro Digital Neo-Brutalism (v2.4) built on the existing color palette, `Bungee` / `Instrument Sans` / `JetBrains Mono` typography, `2px` borders, offset shadows, halftone/CRT textures, and no OS desktop simulation.

## Evidence on Hand

* **Profile & CV:** `assets/profile.jpg`, `assets/bret-muchoni.pdf`, and bio/experience data in `pages/about.html` (`4+` years experience, currently at **wCyber Solutions** since February 2024, `4` publicly shipped personal builds alongside private/work projects, BSc Hons Computer Systems Engineering).
* **Project case studies (`js/projects-data.js`):**
  1. *Clipse Video Player* (`assets/clipse-video-player-preview.png`)
  2. *Pressroom (Poster Maker)* (`assets/poster-maker-preview.png`, `assets/poster-maker/pressroom-lockup-horizontal.jpg`)
  3. *Dementia Care Application*
  4. *Shona Wordle*
  5. *CoLT Training Platform*
  6. *Bret's Blog* (`https://blog.bretmuchoni.dev`)
* **Testimonials:** Stored in `js/testimonials-data.js`.

## Product Principles

1. **Show real shipped work first:** Lead with concrete projects, architecture, and artifacts rather than vague claims.
2. **Make contact effortless:** Keep reaching out (Contact page, email, social links) and CV access one click away across the experience.
3. **Pair engineering depth with tactile craft:** Present backend/systems competence and frontend personality in equal measure.
4. **Stay fast, readable, and grounded:** Never let visual framing obscure project details, legible copy, or core navigation.

## Accessibility & Inclusion

* All motion, transitions, and decorative animations must respect `prefers-reduced-motion: reduce`.
* Interactive controls, navigation, and form inputs must maintain high contrast across both Light and Dark modes and support keyboard navigation.
