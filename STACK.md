# DJ Recall — STACK.md

## Overview
Personal DJ self-learning hub. One-pager for refreshing transition techniques before gigs. Static site — no database, no auth.

## Live
- **URL:** https://dj-recall.vercel.app
- **GitHub:** https://github.com/keeltekool/dj-recall
- **Portfolio:** Listed at https://egertv.vercel.app

## Stack
| Layer | Tech |
|-------|------|
| Framework | Next.js 16, App Router |
| Language | TypeScript |
| Styling | Tailwind CSS 4, CSS custom properties |
| Theme | next-themes (light-first, dark mode parity) |
| Fonts | Bebas Neue (display), JetBrains Mono (mono), system sans (body) |
| Hosting | Vercel |

## Design System
- Generated via Claude Design, files in `Design_System_Claude_Design/`
- Light-first: warm cream (#f7ebdd) background, purple (#7c3aed) leading accent, magenta (#e91e8c) secondary
- Dark mode: deep purple (#1a0f26) background, bright magenta (#ff2d9b) accent
- Harmonized with DJ Portfolio site (dj-portfolio-omega.vercel.app) for potential future merging
- Design rules: no shadows, no card-in-card nesting, tonal shifts + borders for elevation

## Content Structure (Single Page)
1. **Hero** — title, subtitle, stats bar (10 techniques, SC Live 4, Refresher)
2. **Techniques** — 10 cards in 3-col grid, each with difficulty pill, description, common mistake, YouTube tutorial link
3. **Gear** — Denon DJ SC Live 4: product image, specs table, manual/product page links, 3 video tutorials, 8-control quick reference cheat sheet
4. **Feed** — iframe embedding FeedBoard Pro's DJ Techniques YouTube feed (`/embed/youtube/dj-techniques?theme=dark`), auto-refreshes every 5min
5. **Resources** — 8 curated YouTube channels with subscriber counts and best-video links

## Key Files
- `src/app/page.tsx` — entire one-pager (all 5 sections)
- `src/data/content.ts` — all technique, gear, and channel data
- `src/app/globals.css` — full design token system (light + dark)
- `src/components/` — FadeIn, ThemeProvider, ThemeToggle

## Dependencies
- **FeedBoard Pro** — provides the embedded YouTube feed via iframe. Feed managed at feedboard-pro.vercel.app → DJ Techniques feed → gear icon → embed settings. If FeedBoard embed breaks, the iframe section shows empty but site remains functional.

## Gotchas
- **iframe theme:** hardcoded to `?theme=dark` — looks best in both light and dark mode of the host site. If you want it to match the host theme dynamically, you'd need to swap the iframe src based on next-themes state.
- **Product image:** downloaded from denondj.com as PNG (sc-live-4.png). If it disappears from their CDN, the local copy in `/public/` is the fallback.
- **YouTube links:** researched April 2026 — videos may be removed or made private over time. Check before a gig.
- **No database:** all content is static in `src/data/content.ts`. Edit there to add/remove techniques or channels.
- **FeedBoard embed route:** requires FeedBoard Pro's `/embed/youtube/[slug]` route to be deployed and the DJ Techniques feed to be marked as embeddable in FeedBoard's settings.
