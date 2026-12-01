# javeedishaq.com — Premium Redesign Plan

**Date:** 1 Dec 2026 · Goes with `flutter-portfolio-plan.md` (content). This file = look and feel.
**Design source:** UI/UX Pro Max design system (style: Minimalism & Swiss; dials: variance 3, motion 3, density 2 = calm, spacious, centered) adapted for a senior engineer.

## 1. Design goal

A visitor should feel, in 5 seconds: **senior, calm, trustworthy, shipped real apps.**
Less content, more white space, real app screenshots, one clear next step (hire / contact).

## 2. Design system

| Token | Value | Use |
|---|---|---|
| Background | `#FAFAF9` warm paper | page |
| Surface | `#FFFFFF` | cards |
| Subtle | `#F4F2EF` | image panels, chips |
| Ink | `#0C0A09` | headings, primary button |
| Body | `#44403C` | paragraphs |
| Muted | `#78716C` | meta, labels (4.6:1 on paper) |
| Border | `#E7E5E4` | hairlines |
| Accent | `#0B5CAD` deep Flutter blue | links, eyebrows, focus ring — used sparingly |
| Success | `#15803D` | "available" dot, LIVE badges |

- **Type:** Newsreader (serif, headings — editorial, premium) · Inter (body/UI) · JetBrains Mono (tiny labels only). Body 17px / 1.65.
- **Spacing:** sections 112–144px apart desktop, 80px mobile. Max width 1080px.
- **Shapes:** radius 16px cards, 999px pills; 1px hairline borders; almost no shadows (one soft shadow on phone frames).
- **Motion:** fade-up 12px, 350ms, once; respects `prefers-reduced-motion`. Hover 200ms.
- **Mode:** light only (premium + readable; drops 5 unused theme variants).

## 3. Information architecture

Nav: **Work · Experience · Writing · Contact** + `Resume` button. (Stack + Open source move to footer.)

### Home (short, 7 blocks)
1. **Hero** — availability pill · serif H1 · 2-line intro · `View work` / `Download resume` · portrait.
2. **Proof strip** — 4 numbers (6+ yrs Flutter · 7,275+ SO rep · 10k+ users 4.8★ · ~8 s → ~300 ms).
3. **Worked with** — Crunch Africa · Hyperhire · Alchemify Space · clients in UK, Canada, South Africa, South Korea, India.
4. **Selected work** — 3 large alternating rows with real phone screenshots: plantUSA · WarrantIQ · Kridaz. Link to all work.
5. **What I do** — 3 columns: Flutter apps · Backend & payments · AI features.
6. **Experience** — compact 5-row list → full page.
7. **CTA block** (dark ink) — "Need a senior Flutter engineer?" Email · Book a call · WhatsApp.

### Other pages
Same tokens; content Flutter-first (see content plan). Case-study template kept, restyled.

## 4. Implementation steps

1. Tokens: `app/globals.css` (light palette, remove unused themes), `tailwind.config.js` (fonts, colors), `app/layout.tsx` (Newsreader, light theme).
2. Shell: `site-header`, `site-footer`, `section-heading`, `whatsapp-button`, `routes.ts`.
3. Content config: `site.ts`, `pages.ts`, `home.ts`, `skills.ts`, `experience.ts`, `projects.ts` (Flutter-first, add WarrantIQ + Kridaz), resume PDF.
4. Home page rewrite.
5. Restyle inner pages: projects list + card, case study, experience, contact, blog list/post, skills, contributions — replace hard-coded dark hex with tokens.
6. QA: `npm run build`, lint, check 375 / 768 / 1440 widths, contrast, keyboard focus, reduced motion, grep for "AI Engineer" / "8+ years" Flutter.
7. Deploy with `./deploy.sh` (only after review).
