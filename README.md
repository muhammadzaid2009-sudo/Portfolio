<div align="center">

# Muhammad Zaid — Security Portfolio

**Learning security from both sides: investigate, build, break (in authorized labs), document.**

[![Live Site](https://img.shields.io/badge/Live-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://muhammad-zaid-portfolio-one.vercel.app/)
[![Status](https://img.shields.io/badge/Status-Actively%20Updated-2ea44f?style=for-the-badge)](#roadmap)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![SVG](https://img.shields.io/badge/Inline%20SVG-FFB13B?style=flat-square&logo=svg&logoColor=black)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)
![Accessibility](https://img.shields.io/badge/a11y-skip%20link%20%2B%20text%20alternatives-5A67D8?style=flat-square)

[**View Live Site**](https://muhammad-zaid-portfolio-one.vercel.app/) ·
[**Contact**](mailto:muhammadzaid2009@outlook.com) ·
[**GitHub**](https://github.com/muhammadzaid2009-sudo) ·
[**LinkedIn**](https://www.linkedin.com/in/muhammad-zaid2009/)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Site Sections](#site-sections)
- [Design System](#design-system)
- [Tech Stack](#tech-stack)
- [Architecture & Content Model](#architecture--content-model)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Deployment](#deployment)
- [SEO & Social Sharing](#seo--social-sharing)
- [Accessibility](#accessibility)
- [Privacy & Responsible Disclosure](#privacy--responsible-disclosure)
- [Roadmap](#roadmap)
- [Connect](#connect)
- [License](#license)

---

## Overview

This repository contains the source of my personal portfolio: a single-page, evidence-first site that presents my work as a **second-year computer science student specializing in cybersecurity**, currently a **SOC L1 intern** working with Wazuh.

The site is built around one idea: *I learn security from both sides — investigation and authorized offensive labs.* Every section is written to show **method and evidence** (what I did, what I found, what I learned) rather than a list of buzzwords. Sample data, project maturity, and unverified claims are explicitly labeled throughout.

| | |
|---|---|
| **Owner** | Muhammad Zaid, Pakistan |
| **Focus** | SOC investigation, web application security, authorized labs, Python/Bash automation |
| **Current role** | SOC L1 Intern (Wazuh SIEM) — DeepAegis, Pakistan |
| **Type** | Static, single-page portfolio with light React controls |
| **Live URL** | <https://muhammad-zaid-portfolio-one.vercel.app/> |

---

## Site Sections

The page is a single scrolling document with a sticky anchor navigation, a light/dark toggle, and numbered section labels (`01 / About` → `11 / Contact`).

| # | Section | What it shows |
|---|---------|---------------|
| — | **Hero** | Positioning statement, CTAs (view work, get in touch, download CV), and a *synthetic* Wazuh event-summary card (clearly labeled sample data, no employer telemetry) |
| 01 | **About** | Short bio plus learning-profile links (TryHackMe: 350+ labs, 170+ day streak; Hack The Box profile) |
| 02 | **Now** | Four active learning tracks: Blue team (SOC internship), Offensive security (authorized labs), Scripting (practical tools), Systems (foundations) |
| 03 | **Experience** | SOC L1 Intern role at DeepAegis, described at a high level — Wazuh, Apache, and web-server log triage |
| 04 | **Selected Work** | Write-Ups, Scripts & Tools, an in-progress authentication log analyzer, CTF/Lab docs (GitBook), and Medium articles, each with a "why it exists" note |
| 05 | **Featured Work** | A closer look at one write-up (Silent Monitor CTF) and two tools (a modular recon toolkit, an educational keylogger/C2 sample), with previews and a lab demo video |
| 06 | **Home Lab** | VMware lab diagram: Kali attacker → four vulnerable targets → Wazuh 4.14 telemetry → write-ups, with a full text alternative |
| 07 | **Lab Case Study** | A synthetic, step-by-step path-traversal alert walkthrough (Alert → Triage → Evidence → Conclusion → Next) |
| 08 | **Skills** | Three tiers: *Hands-on*, *Learning now*, *Planned next*, plus a milestone note on longer-term interests |
| 09 | **Certifications** | TryHackMe Jr Penetration Tester, TryHackMe Pre Security (Legacy), LetsDefend SOC Member badge — each with module/lab counts and verification links |
| 10 | **Writing** | Links to GitHub write-ups, GitBook lab docs, and Medium |
| 11 | **Contact** | CV download, email, and all professional profiles |

---

## Design System

A calm, editorial look built to feel professional rather than flashy. The content does the talking.

### Principles

- **Evidence over decoration.** Concrete facts (labs completed, modules, dates) instead of vague skill bars.
- **Honest labeling.** Sample data, project maturity, and unverified items are explicitly marked (e.g. "Synthetic interface sample," "Experimental," "Educational · Authorized lab use only").
- **Readable first.** Strong typographic hierarchy, generous whitespace, short paragraphs.
- **Editorial rhythm.** Numbered section eyebrows (`01 / About`) and italic emphasis in headlines (for example, *both sides.*).

### Visual language

| Element | Choice |
|---------|--------|
| **Theme** | Light/dark toggle, cool-gray surface by default (`theme-color: #e8edf1`) |
| **Layout** | Single column flow with card grids for tracks, projects, and certifications |
| **Navigation** | Sticky anchor nav with a skip-to-content link and `MZ.` wordmark |
| **Status chips** | `In progress`, `Building`, `Learning`, `Experimental`, `Authorized labs`, `Published` |
| **Data card** | Wazuh-style event summary in the hero (explicitly marked *Synthetic interface sample. No employer telemetry shown.*) |
| **Diagrams** | Custom inline SVG for the home lab workflow and the lab case study, each with a full text alternative |
| **Media** | Embedded demo video for the keylogger/C2 lab walkthrough |
| **Badges** | Real certification and badge artwork embedded where available (e.g. LetsDefend SOC Member) |

---

## Tech Stack

> The portfolio builds to static files using Vite. React and Base UI power the interactive controls (nav, theme toggle, copy actions). No application server or database is required in production.

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Markup** | HTML5 (semantic) | Document structure, landmarks, anchors |
| **Styling** | CSS3 | Layout, theming, responsive design |
| **Controls** | React + Base UI | Navigation, theme toggle, copy action |
| **Build** | Vite | Development server and static production output |
| **Graphics** | Inline SVG | Home lab diagram, lab case study diagram, Open Graph card |
| **Hosting** | Vercel | Production deployment |
| **Version control** | Git & GitHub | Source and history |

---

## Architecture & Content Model

The site is a single `index.html` entry point with section anchors. Content is organized as repeating components:

```mermaid
flowchart LR
    A[Hero] --> B[01 About]
    B --> C[02 Now]
    C --> D[03 Experience]
    D --> E[04 Selected Work]
    E --> F[05 Featured Work]
    F --> G[06 Home Lab]
    G --> H[07 Lab Case Study]
    H --> I[08 Skills]
    I --> J[09 Certifications]
    J --> K[10 Writing]
    K --> L[11 Contact]
```

### Home lab workflow (as shown on the site)

```mermaid
flowchart LR
    K["Kali Linux<br/>(authorized labs)"] --> T["Virtual targets<br/>Metasploitable 2 · OWASP BWA<br/>Windows 10 · Windows Server 2022"]
    T --> W["Wazuh 4.14<br/>Windows + Linux telemetry<br/>Sysmon · FIM · PowerShell"]
    W --> D["Write-up<br/>Evidence + lessons"]
```

> The lab runs in isolated VMware environments on a Windows 11 host. **No employer systems or data are involved.**

### Lab case study flow (synthetic)

```mermaid
flowchart LR
    A[Alert] --> T[Triage] --> E[Evidence] --> C[Conclusion] --> N[Next]
```

> Teaching scenario based on alert types studied in authorized labs. Contains no employer data.

---

## Project Structure

<!-- VERIFY: replace with the real tree from your repo (run `tree -L 2` locally). -->

```text
Portfolio/
├── index.html          # Single-page site
├── src/
│   ├── main.jsx                     # React + Base UI controls (nav, theme toggle, copy)
│   └── base-ui.css                  # Base UI component styles
├── styles.css           # Shared page styles
├── script.js            # Video fallback behavior
├── assets/
│   ├── og-card.svg / og-card.png    # Open Graph / Twitter preview image
│   ├── Muhammad-zaid-resume.pdf     # Downloadable CV
│   ├── key-logger-tutorial-*.mp4    # Lab demo video (featured project)
│   └── letsdefend-soc-member-*.png  # LetsDefend SOC Member badge
├── vercel.json          # Response headers / deployment config
└── README.md
```

---

## Getting Started

Use Node.js 22.12 or newer and npm.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. To check the production output:

```bash
npm run build
npm run preview
```

The page content lives in `index.html`. Base UI controls are in `src/main.jsx`, their styles are in `src/base-ui.css`, and shared page styles are in `styles.css`. The small `script.js` handles video fallback behavior for the lab demo clip.

## Deployment

Vercel detects Vite automatically. Use `npm run build` as the build command and `dist` as the output directory. Existing response headers remain in `vercel.json`.

If mirroring elsewhere (e.g. GitHub Pages), publish the contents of `dist` after building and set the Vite base relative to support subdirectory hosting. A Pages build workflow is not included.

## SEO & Social Sharing

| Feature | Implementation |
|---------|----------------|
| **Title** | `Muhammad Zaid — Security portfolio` |
| **Meta description** | CS student focused on cybersecurity, SOC investigation, web application security, and hands-on labs |
| **Canonical URL** | `https://muhammad-zaid-portfolio-one.vercel.app/` |
| **Open Graph** | `og:title`, `og:description`, `og:type=website`, `og:image`, `og:image:width/height`, `og:site_name` |
| **Twitter Card** | `summary_large_image` with title, description, and image |
| **Social image** | `assets/og-card.png` |
| **Viewport** | `width=device-width, initial-scale=1` for mobile |
| **Theme color** | `#e8edf1` |

---

## Accessibility

- **Skip to content** link at the top of the page
- **Semantic landmarks** and in-page anchor navigation
- **Text alternatives** for the home lab and lab case study SVG diagrams
- **Alt text** on badge imagery
- Clear heading hierarchy and descriptive link text
- Light/dark theme toggle for visual comfort

---

## Privacy & Responsible Disclosure

This portfolio is deliberately conservative about what it shows:

- Professional work is described **at a high level only**. No client names, internal systems, or employer telemetry.
- The hero Wazuh card and the lab case study alert excerpt are **synthetic sample data**.
- All offensive security work is performed in **authorized, isolated lab environments** (VMware, on a personal Windows 11 host).
- Tools linked from the portfolio are **early experiments**; the keylogger/C2 sample is explicitly marked **educational, authorized-lab use only**.

---

## Roadmap

- [x] Redesigned single-page portfolio with light/dark theme
- [x] Home lab diagram with text alternative
- [x] Featured Work section (write-up + project deep dives, lab demo video)
- [x] Synthetic lab case study (path-traversal triage walkthrough)
- [x] Certifications section with verifiable links
- [x] CV download and Hack The Box profile link
- [ ] Add dated Medium article list
- [ ] Add a second sanitized Wazuh investigation case study
- [ ] Add per-project detail pages or write-up previews
- [ ] Add Active Directory attack and defense lab write-ups

---

## Connect

| Platform | Link |
|----------|------|
| Email | [muhammadzaid2009@outlook.com](mailto:muhammadzaid2009@outlook.com) |
| LinkedIn | [muhammad-zaid2009](https://www.linkedin.com/in/muhammad-zaid2009/) |
| GitHub | [muhammadzaid2009-sudo](https://github.com/muhammadzaid2009-sudo) |
| TryHackMe | [muhammadzaid2009](https://tryhackme.com/p/muhammadzaid2009) |
| Hack The Box | [View profile](https://profile.hackthebox.com/profile/019defa4-f02e-7196-95ff-23ee5da08101) |
| GitBook | [CTF & Lab Docs](https://muhammad-zaid.gitbook.io/mzaid-ctf-docs/) |
| Medium | [@muhammadzaid2009](https://medium.com/@muhammadzaid2009) |

---

## License

<!-- VERIFY: add a LICENSE file and update this line. -->
© Muhammad Zaid. All rights reserved. Please do not copy personal content, certifications, or branding. Feel free to take inspiration from the structure and layout.

<div align="center">

*Built while learning. Updated as I learn more.*

</div>
