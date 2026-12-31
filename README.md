# dMAT Prep by Abroad Aspirants

dMAT preparation platform for Abroad Aspirants Consultancy. Original exam-style
practice, timed mocks and step by step lessons for Indian graduates applying for
a Master's in Germany.

> **Disclaimer:** Independent preparation service. Not affiliated with or endorsed
> by g.a.s.t., TestDaF-Institut, DAAD or APS India.
>
> This is a demo build in phased delivery. Online payment is not active, accounts
> are not enabled, and several routes resolve to the 404 page until their build
> step lands.

## Stack

- **Client:** React 18 + TypeScript + Vite + Tailwind CSS + React Router + Lucide icons
- **Server:** Node.js + Express + TypeScript + Zod
- **Deployment (Vercel):** static frontend in `client/dist` plus a serverless catch-all function at
  `api/[...slug].ts` that delegates every `/api/*` request to the same Express app (`server/src/app.ts`).
  Local development uses `server/src/index.ts`. Express, cors and zod are root dependencies so Vercel
  installs them for the function.
- **Design tokens:** CSS variables in `client/src/index.css` (paper, mist, sky, ink,
  spruce, marigold, signal, line, control)
- **Type:** Schibsted Grotesk (headings), Atkinson Hyperlegible Next (body),
  Atkinson Hyperlegible Mono (timers, scores)

## Quick start

```bash
npm install                  # root (concurrently)
npm install --prefix server
npm install --prefix client
npm run dev                  # client on :5173, API on :4000 (proxied at /api)
```

## Client configuration

Edit `client/src/config/site.ts` before launch: logo, phone, WhatsApp, email,
addresses, services, admin emails. Empty values hide the matching element.
Exam facts, dates, centres and official links live in `client/src/data/exam.ts`.

## Current state (steps 1-2 delivered)

- Design system rework: new tokens, fonts, brand mark and favicon
- Header with sticky scroll state and full-height mobile menu; footer with the
  required independence disclaimer
- Home page with all sixteen sections, including:
  - Deadline strip computed in Asia/Kolkata, auto-hides when no sitting remains
  - Working hero Latin square puzzle (answer A) with a 75 second ring that starts
    on first tap, staggered solve animation, explanation and time taken
  - Follow-up equation puzzle (A = 10, B = 16, C = 17) with keypad inputs
  - Interactive exam timeline, question-type tabs, filterable paper list,
    click-to-load video player, package comparison table with suggestion helper,
    .ics calendar downloads, eligibility checker, consultancy enquiry form
- Enquiries API with Zod validation, consent enforcement and per-IP rate limiting
- 404 page with a small Latin square

## Demo limitations

- Attempts and enquiries use an in-memory store in the serverless function; data resets on cold starts.
  Production needs Firestore or a KV store before launch.
- No production authentication or payments yet.

## Tests

```bash
npm test --prefix server   # 10 tests: question validity, grading, API flow, serverless handler
```

## Next build steps

1. Seeded question generators with automated tests (Latin squares, equations,
   figure sequences, academic passages)
2. Exam player with server-owned clock, autosave, resume and results with heatmap
3. Practice library, mock tests, videos, tips, dates, eligibility and packages pages
4. Sign-in (Firebase), dashboard, Razorpay test-mode checkout, admin CMS
5. Legal pages, SEO, accessibility and performance polish

## Official sources

- https://www.d-mat.de/en/dmat-in-india/
- https://www.d-mat.de/en/faq-graduate-students-india/
- https://www.gast.de/portal/center-search/center-search/dmat/exams/worldwide?lang=en
- https://aps-india.de/dmat/
