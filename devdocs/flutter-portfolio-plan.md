# javeedishaq.com — Flutter Repositioning Plan

**Date:** 1 Dec 2026 · **Goal:** a recruiter who opens the site from the Flutter resume sees the *same person* in 5 seconds: **Senior Flutter Engineer (Full-Stack)** who ships production iOS/Android apps, builds the backend behind them, and adds AI features.
**Source of truth:** `career-growth-job-search/career/flutter-job-search/Javeed_Ishaq_Flutter_Resume.pdf`. The site must never claim more than the resume.
**Time box:** Phase 0–2 = **one working day max**. Job applications continue daily; the site is support, not the job search.

---

## 1. Audit — what's wrong today

| # | Problem | Where | Why it hurts |
|---|---|---|---|
| 1 | Site says **"Full-Stack AI Engineer"**; resume says **Senior Flutter Engineer** | `config/site.ts`, `config/pages.ts`, hero in `app/(root)/page.tsx`, JSON-LD `jobTitle` | Recruiter clicks the resume link → sees a different person → trust drops. **Biggest issue.** |
| 2 | Downloadable resume is the **old AI-engineer PDF** | `public/javeed-ishaq-resume.pdf` | Two different resumes in one funnel. |
| 3 | **"8+ years shipping cross-platform apps"** for Flutter | `config/skills.ts` (Flutter entry) | Breaks your own rule (6+ yrs Flutter, never 8+). An interviewer will catch it. |
| 4 | **Flutter dates don't add up**: Flutter tagged at EEIZO (2017) and GTek (2018); NFT Membership dated 2018, Mulavip 2019 | `config/experience.ts`, `config/projects.ts` | 2018 Flutter apps = 8 yrs Flutter, contradicting "6+". Fix the real dates or the tags. |
| 5 | "9 years in software" (resume) vs "8+ yrs" (site) | resume summary vs `config/home.ts` | Pick one and use it everywhere. (CLAUDE.md says 8+; resume says 9. Both true — choose one.) |
| 6 | Hero visual = HuntKit browser + SQL code | home hero | Says "web/AI dev", not "mobile dev". |
| 7 | Missing from site: **WarrantIQ** (your own live app), **Kridaz**, **AI room visualiser** (no page), **Alchemify Space** as employer, Laravel client work | `config/projects.ts`, `config/experience.ts` | Your strongest *Flutter* proof is absent; HuntKit (not Flutter) is project #1. |
| 8 | Client-app pages use `/logo.png` as screenshots | Sabroso, BaridX, Mulavip, NFT in `config/projects.ts` | Empty gallery = looks unfinished. |
| 9 | Name mismatch: **BreadEx** (resume) vs **BaridX** (site) | `config/projects.ts` | Pick the real store name. |
| 10 | No store links (App Store / Google Play) on any app | `config/projects.ts` | "Live on the stores" with no link is unverifiable. |
| 11 | Only 1 blog post, and it's NestJS/RAG | `content/blog/` | No Flutter writing on a Flutter portfolio. |

**What to keep:** the design system, dark theme, case-study template, Stack Overflow + GDG proof, plantUSA numbers, blog engine, Web3Forms contact, deploy script. This is a **content swap**, not a redesign.

---

## 2. Positioning (one line everywhere)

- **Title:** Senior Flutter Engineer (Full-Stack)
- **One-liner:** I build and ship production Flutter apps for iOS and Android — and the Supabase/Laravel backend behind them.
- **Proof order on every page:** shipped apps (store links) → numbers → Stack Overflow → backend + AI as the edge.
- **Availability pill:** `Open to remote Senior Flutter roles & contracts · UTC+5`

---

## 3. Content plan — page by page

### 3.1 Home (`app/(root)/page.tsx` + `config/home.ts`)

| Order | Section | Content |
|---|---|---|
| 00 | **Hero** | H1: *"I ship production Flutter apps — and build the backend behind them."* · Sub: *"Senior Flutter engineer, 6+ years of Flutter and 9 years in software. Apps live on the App Store and Google Play for clients in South Africa, South Korea, the UK and Pakistan: payments, bookings, real-time tracking, offline sync and AI features."* · CTAs: **See shipped apps** · **Download resume (PDF)** |
| | Hero stats | `6+ yrs` Flutter in production · `7,275+` Stack Overflow rep (Dart/Flutter) · `10k+ · 4.8★` NFT Membership app · `~8 s → ~300 ms` plantUSA identification |
| | Hero visual | Replace HuntKit browser + SQL with **2–3 phone mockups** (plantUSA, WarrantIQ, Kridaz) + a short **Dart snippet** card (e.g. a Riverpod provider or BLoC event handler from a real app). |
| 01 | **Shipped Flutter apps** (replaces "AI in production") | Grid of 6 cards, each with screenshot, one-line result, stack chips, store badges: plantUSA · WarrantIQ · AI room visualiser · Kridaz · NFT Membership · CarPool |
| 02 | **How I build Flutter apps** (replaces the 6-step "One engineer, the whole product" pipeline) | 01 Architecture — BLoC, Riverpod, Clean Architecture · 02 Data — offline-first sync, real-time updates · 03 Commerce — payments, booking & ordering, webhooks · 04 Backend — Supabase (RLS, Edge Functions), Laravel, REST · 05 AI — Gemini/OpenAI, structured JSON, image diagnosis · 06 Release — App Store & Google Play, CI/CD |
| 03 | **Case studies** | 3 deep ones: plantUSA, Kridaz, WarrantIQ (see 3.3) |
| 04 | **Experience** | Title: *"Remote Flutter engineer since 2020, across three continents."* Timeline from resume |
| 05 | **Stack** | Flutter first (see 3.4) |
| 06 | **Writing** | Flutter posts first |
| 07 | **Community / proof** | Stack Overflow · GDG Live Pakistan · Remotebase Hackfest lead · Zena Tamkin mentoring |
| 08 | **Contact** | *"Hiring a senior Flutter engineer?"* · Calendly · email · WhatsApp (for client work) |

### 3.2 Projects / Work (`config/projects.ts`)

New order (first 3 = `featuredProjects`):

| # | id | Title | Type | Status | Lead line |
|---|---|---|---|---|---|
| 1 | `plantusa` | plantUSA — AI Plant Identifier | Professional | Live · App Store & Google Play | Flutter + Supabase app; photo → species + disease diagnosis; ~8 s → ~300 ms |
| 2 | `kridaz` **(new)** | Kridaz — Sports Venue Booking | Professional | Completed (check if live before saying so) | Flutter player + venue-owner app; slot booking without double-booking; Razorpay + webhooks; phone OTP |
| 3 | `warrantiq` **(new)** | WarrantIQ — AI Warranty Tracker | Personal (own app) | Live · Google Play | AI reads product/date/serial from a receipt; on-device reminders; claim PDFs; home-screen widget |
| 4 | `room-visualiser` **(new)** | AI Room Visualiser (UK fireplace retailer) | Professional | Live | Flutter (Riverpod) staff app; product rendered into customer's room photo; Supabase + Next.js admin |
| 5 | `nft-membership` | NFT Membership App | Professional | Google Play | BLoC, secure transactions, 10k+ users, 4.8★ |
| 6 | `carpool` | CarPool — Ride-sharing | Professional | Submitted to Google Play (2026) | **Reframe Flutter-first:** live tracking + sync; AI vehicle lookup as a second section |
| 7 | `sabroso-pakistan` | Sabroso | Professional | — | Food ordering, payments, order tracking |
| 8 | `breadex` | BreadEx *(confirm real name)* | Professional | — | Grocery, payments, live order tracking |
| 9 | `mulavip-rentals` | Mulavip Rentals | Professional | — | Booking, live availability |
| 10 | `nurselife` | NurseLife — AI Document Verification | Professional | — | Keep, lower down (backend/AI edge) |
| 11 | `huntkit` | HuntKit — AI side project | Personal | Live | Keep at the end as "side project", not first |

**Case-study template for Flutter apps** (reuse the existing `CaseStudy` type — only the content changes):

1. **Headline** with the result (number or store status)
2. **Meta:** Role · Platforms (iOS / Android) · Stack · Timeline · Store links
3. **Problem** (2–3 lines, user-facing)
4. **Architecture:** flow = *Flutter app (state mgmt) → backend → data*; pipelines = the 1–2 key user flows
5. **4 Flutter decisions** with *why* (e.g. "Riverpod over BLoC here because…", "compress to 512 px before upload", "optimistic UI with rollback for slot holds", "offline cache for…")
6. **Code:** one real Dart snippet (not SQL) — provider, repository, or BLoC handler
7. **Screenshots:** 3–5 real phone screens
8. **Next case study** link

Deep case studies to write: **plantUSA** (rewrite: add the Flutter side — camera, compression, state, result UI), **Kridaz**, **WarrantIQ**. Others stay as short cards with real screenshots.

### 3.3 Experience (`config/experience.ts`) — mirror the resume exactly

| id | Position | Company | Dates | Change |
|---|---|---|---|---|
| `alchemify` (rename from `freelance-ai`) | Senior Flutter Engineer (Freelance) | Alchemify Space | Jan 2025 – Present | Bullets: plantUSA, room visualiser, Kridaz, **+ Laravel backends for 4 Canada clients**. Skills: Flutter, Dart, Riverpod, Supabase, PostgreSQL, Laravel, Gemini |
| `crunch-africa-2` | Product Engineer (Flutter, Full-Stack) | Crunch Africa | Dec 2024 – Present | Lead with "Led mobile UI and app architecture", auth/roles/file-upload modules, CarPool release; NurseLife AI last |
| `hyperhire` | Senior Flutter Developer (Full Stack) | Hyperhire | Oct 2023 – Nov 2024 | Keep; align wording to resume |
| `crunch-africa-1` | Senior Apps Developer | Crunch Africa | Mar 2020 – Sep 2023 | Add "CarPool live tracking and sync" |
| `gtek` | Full Stack Engineer | GTek | Nov 2018 – Feb 2020 | **Remove Flutter tag** unless it was truly Flutter (date math) |
| `eeizo` | Full Stack Engineer | EEIZO | Sep 2017 – Oct 2018 | **Remove Flutter tag** (Flutter wasn't stable until Dec 2018) |

### 3.4 Stack (`config/skills.ts` + `skillGroups` in `config/home.ts`)

Order = resume order. Fix the Flutter line to **"6+ years"**.

1. **Mobile (core):** Flutter, Dart, BLoC, Riverpod, Clean Architecture, offline-first sync, real-time, responsive UI, performance
2. **App features:** payments, booking & ordering, live tracking, auth, push notifications, store release
3. **Backend:** Supabase (Postgres, RLS, Edge Functions), Firebase, PostgreSQL, REST, **Laravel**, JWT, webhooks
4. **AI in apps:** Gemini, OpenAI, structured JSON, image diagnosis, pgvector
5. **Working knowledge:** TypeScript, Node.js/NestJS, Next.js admin panels
6. **Tools:** Git, GitHub, CI/CD, Docker, Jira, ClickUp

Add icons if missing: Firebase, Laravel. `featuredSkills = skills.slice(0, 6)` → Flutter, Dart, Supabase, Firebase, PostgreSQL, Gemini.

### 3.5 Writing (`content/blog/`)

Publish **3 Flutter posts** (repurpose LinkedIn drafts from `linkedin-posts.md`; one post = one LinkedIn post + one blog page):

1. *How I cut plant identification from 8 s to 300 ms in a Flutter app* (Flutter side + pgvector)
2. *Preventing double-booking in a Flutter + Supabase booking app* (Kridaz)
3. *BLoC vs Riverpod: which I pick for client apps, and why*

Keep the NestJS/RAG post, but list it after the Flutter ones.

### 3.6 Contributions (`config/contributions.ts`)

Put Flutter first: `flutter-multi-language-and-light-dark-theme-with-riverpod-demo`, `ai-plant-detection-app`, then the rest. Featured = first 3.

### 3.7 SEO & meta

| File | Change |
|---|---|
| `config/site.ts` | `name: "Javeed Ishaq — Senior Flutter Engineer"`, new `description`, `availability`, keywords Flutter-first (Flutter Developer, Senior Flutter Engineer, Dart, Riverpod, BLoC, Supabase, Firebase, Mobile App Developer, iOS, Android, Remote, Pakistan) |
| `config/pages.ts` | Rewrite every `metadata.title/description` Flutter-first. Contact: "Hire a Senior Flutter Engineer" |
| `app/(root)/page.tsx` | `metadata.title.absolute`, JSON-LD `jobTitle: "Senior Flutter Engineer"`, `knowsAbout` Flutter-first |
| `public/og-image.png` | Regenerate with new title (LinkedIn/WhatsApp previews) |
| `config/site.ts` → `company.description` | Keep (Alchemify Space is a Flutter + AI studio — already fits) |

---

## 4. Inputs needed from you (collect before Phase 3)

- [ ] **Real dates** for NFT Membership, Mulavip, Sabroso, BreadEx (fixes audit #4)
- [ ] Real name: **BreadEx or BaridX**?
- [ ] **Store links:** plantUSA (both), WarrantIQ, NFT Membership, CarPool (when approved), any others still live
- [ ] **Screenshots** (3–5 phone screens each): plantUSA, WarrantIQ, Kridaz, room visualiser, NFT Membership
- [ ] Is **Kridaz live**? Client OK to show it? Room visualiser: keep retailer unnamed
- [ ] One **real Dart snippet** per deep case study (no client secrets)
- [ ] Current Stack Overflow rep (update number if it changed)
- [ ] Decide: **"8+ years"** or **"9 years"** in software — one number everywhere

---

## 5. Implementation — step by step

### Phase 0 — Stop the mismatch (≈ 30 min, deploy same day)

1. Copy the Flutter resume → `public/javeed-ishaq-resume.pdf` (keep the same filename so all links keep working).
2. `config/site.ts`: name, description, availability, keywords.
3. `config/pages.ts`: all metadata Flutter-first.
4. `app/(root)/page.tsx`: `metadata`, JSON-LD `jobTitle` + `knowsAbout`, hero H1 + sub-paragraph text only.
5. `config/skills.ts`: Flutter "8+" → "6+".
6. `npm run build` → `./deploy.sh`.

### Phase 1 — Config content (≈ 2 h)

7. `config/experience.ts`: rewrite per 3.3 (titles, Alchemify Space, bullets from resume, remove pre-2019 Flutter tags).
8. `config/skills.ts` + `skillGroups`: reorder per 3.4; add Firebase/Laravel icons in `components/common/icons`.
9. `config/home.ts`:
   - `heroStats` → 4 Flutter stats (3.1)
   - `pipeline` → 6 "How I build Flutter apps" steps
   - `aiFeatures` → rename to `shippedApps` (name, where/status, result, text, stack, href, storeLinks)
   - `clientApps` → keep or fold into `shippedApps`
10. `config/constants.ts`: add `ValidSkills` if needed (e.g. `"Razorpay"`, `"Firebase"` exists, `"Laravel"` exists).
11. `config/contributions.ts`: reorder per 3.6.

### Phase 2 — Home page layout (≈ 2–3 h)

12. Hero visual: swap HuntKit browser + SQL for phone mockups + Dart snippet card.
13. Section "One engineer, the whole product" → "How I build Flutter apps" (reads new `pipeline`).
14. Section "01 / AI in production" → "01 / Shipped Flutter apps"; render `shippedApps` with store badges.
15. Update section eyebrows/titles (Experience, Stack, Contact copy).
16. Contact section: "Hiring a senior Flutter engineer?" + Calendly + resume.
17. Build, check mobile view, deploy.

**→ Stop here if job applications are behind. Phase 0–2 already fix 90% of the problem.**

### Phase 3 — Projects & case studies (≈ 1–2 evenings, needs inputs from §4)

18. Add `storeLinks?: { appStore?: string; googlePlay?: string }` to `ProjectInterface`; render badges in the project card + case-study header.
19. Add projects: `warrantiq`, `kridaz`, `room-visualiser` (+ images in `public/projects/<id>/`).
20. Reorder `Projects` per 3.2; rewrite plantUSA case study Flutter-first; reframe CarPool Flutter-first.
21. Replace `/logo.png` placeholders with real screenshots (or delete `pagesInfoArr` entries that have none).
22. Default the projects page filter to "Mobile Dev" if a filter exists.

### Phase 4 — Proof & polish (spread over 2–3 weeks, alongside LinkedIn posts)

23. Publish the 3 Flutter blog posts (one per week, same day as the LinkedIn post).
24. Regenerate `public/og-image.png`.
25. Google Search Console: resubmit sitemap.
26. LinkedIn: Featured section → site + plantUSA case study; contact info → javeedishaq.com.

### QA checklist (every deploy)

- [ ] `grep -rn "AI Engineer\|8+ years.*Flutter\|8+ yrs.*Flutter" config app components` → no wrong hits
- [ ] `npm run build` and `npm run lint` pass
- [ ] Resume button downloads the **Flutter** PDF
- [ ] All store links open the right app
- [ ] Home looks right on a phone (recruiters open links on mobile)
- [ ] Every number on the site matches the resume

---

## 6. Definition of done

A recruiter who reads only the hero + first section can answer: *"Senior Flutter engineer, 6+ years, apps live on both stores, also does the backend."* — and every claim has a store link, a screenshot or a number behind it.
