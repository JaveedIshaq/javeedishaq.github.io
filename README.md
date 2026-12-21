# javeedishaq.com — Astro + GSAP

Personal portfolio of Javeed Ishaq, Senior Flutter Engineer.

## Run

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run preview
```

## Where things live

- `src/data/site.ts` — all content (stats, projects, experience, skills, links). Edit this first.
- `src/components/` — one file per section (Hero, About, Services, Work, Skills, Experience, Contact).
- `src/scripts/motion.ts` — every animation: preloader, Lenis smooth scroll, SplitText reveals, stacked cards, pinned horizontal skills, timeline progress, magnetic buttons, custom cursor.
- `src/styles/global.css` — colour tokens, fonts, shared button / pill styles.

Respects `prefers-reduced-motion`: animations, smooth scroll and the preloader are skipped.

## Deploy

```bash
./deploy.sh      # builds and force-pushes dist/ to the gh-pages branch
```

GitHub Pages serves the `gh-pages` branch at www.javeedishaq.com. The old Next.js site is kept in the `legacy-nextjs` branch.
