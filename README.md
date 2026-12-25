# Ankit Yadav — Creative Portfolio Playground

![Ankit Yadav Portfolio Preview](./public/og-image.jpg)

**Live Site:** https://ankityadav071.github.io/ankitdyadav-portfolio/

Personal creative portfolio repository for **Ankit Yadav** — aspiring filmmaker, scriptwriter (co-writer of draft universes *Crystal Verse* & *Zombieverse*), vibecoder, cinephile, meme editor (`@ankitd.yadav`), and Civil Engineering student from **Hapur, India**.

> Built as a bold, playful Gen-Z Neo-Pop creative playground featuring draggable stickers, vibrant color-blocked cards, interactive beat pads, **Bricolage Grotesque** & **DM Sans** typography, **React**, **Vite**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Featured Projects & Repositories

> **Note:** Private repositories are listed strictly as plain-text references (non-clickable). Only public repositories include a clickable GitHub link.

| Project | Status | Live Site | Repository |
| --- | --- | --- | --- |
| **Raven App** | Live (`v1.5.0-BETA`) | [ravensc.indevs.in](https://ravensc.indevs.in/) | [Ankityadav071/Raven-App](https://github.com/Ankityadav071/Raven-App) (Public) |
| **ReviewMyX** | Live | [reviewmyx.vercel.app](https://reviewmyx.vercel.app/) | `Ankityadav071/ReviewMyX` (Private Repo) |
| **ScriptShow** | Live | [scriptshow.qzz.io](https://scriptshow.qzz.io/) | `Ankityadav071/scriptshow` (Private Repo) |
| **Drishya (दृश्य)** | In Production (Kotlin · Android) | — | `Ankityadav071/drishya` (Private Repo) |
| **Album Vault** | Open Source (`v1.2.0` · Kotlin · Android) | — | [Ankityadav071/album-vault](https://github.com/Ankityadav071/album-vault) (Public) |
| **Cinema Ki Pathshala (सिनेमा की पाठशाला)** | Archived / Defunct (no longer maintained) | [cinemakipathsala.indevs.in](https://cinemakipathsala.indevs.in/) *(archive)* | `Ankityadav071/Cinemakipathsala` (Private Repo) |

## Creative & Writers' Room

- **Crystal Verse** — Co-writer · Draft Universe (in development)
- **Zombieverse** — Co-writer · Draft Universe (in development)

## Elsewhere on the Internet

- **Letterboxd:** [AnkitDyadav](https://letterboxd.com/AnkitDyadav/)
- **Moctale:** ID `ankitdyadav` — [moctale.in](https://www.moctale.in/)
- **Instagram (Meme & Edit Page):** [@ankitd.yadav](https://instagram.com/ankitd.yadav)
- **LinkedIn:** [ankit-yadav-2534a1326](https://in.linkedin.com/in/ankit-yadav-2534a1326)
- **Email:** [ay4304550@gmail.com](mailto:ay4304550@gmail.com)

## Redacted Public CV Summary

- **B.Tech in Civil Engineering** — JMS Institute of Technology (2025 – Present, Pursuing)
- **Diploma in Civil Engineering** — Government Polytechnic Ghaziabad (2022 – 2025, 68.94%)
- **Bachelor of Arts (B.A.) — Private** — Chaudhary Tara Chand Janta Degree College, Hapur / CCSU Meerut (2022 – 2025, 59.64%)
- **Intermediate (Class XII)** — Tagore Shiksha Sadan Inter College, Hapur (2021 – 2022, 75.2%)
- **High School (Class X)** — Tagore Shiksha Sadan Inter College, Hapur (2019 – 2020, 79.3%)
- **Skills:** AutoCAD & design tools, Microsoft Office, Vibecoding (Web & Android), Scriptwriting, Video & Meme Editing, Communication, Time management, Presentation skills, Team collaboration
- **Languages:** Hindi, English

*Private personal details and direct contact identifiers are intentionally omitted from this public repository.*

## Local Development

```bash
npm install
npm run dev
```

## Tests & Production Build

```bash
npm test
npm run build
```

## Deployment

`vite.config.ts` uses `base: './'`, so the same `dist/` bundle deploys cleanly to both:

- **GitHub Pages** — via the included `.github/workflows/deploy.yml` workflow (Settings → Pages → Source: *GitHub Actions*)
- **Vercel** — zero-config via the included `vercel.json`
