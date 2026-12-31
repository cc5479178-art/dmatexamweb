# dMAT Prep by Abroad Aspirants

Independent dMAT preparation platform — Phase 1 foundation build (demo).

> **Disclaimer:** Independent dMAT preparation resource. Exam administration and APS verification are
> handled by the relevant official organisations. Requirements can change; always consult official sources.
>
> This is a **demo build**. Prices shown are illustrative proposals, purchases are disabled, and the
> diagnostic uses in-memory storage. Not production-ready.

## Stack

- **Client:** React 18 + TypeScript + Vite + Tailwind CSS + React Router
- **Server:** Node.js + Express + TypeScript + Zod (diagnostic quiz API, server-side grading)

## Quick start

```bash
npm install                  # root (concurrently)
npm install --prefix server
npm install --prefix client
npm run dev                  # client on :5173, API on :4000 (proxied at /api)
```

## What Phase 1 includes

- Design system: brand palette (navy/coral/gold/paper), Manrope + Inter typography, accessible
  components (buttons, cards, forms, accordions), skip link, focus rings, reduced-motion support
- Routing skeleton for all public routes (stub pages clearly marked as Phase 1 placeholders)
- Home page: hero, exam-at-a-glance, practice topics, proposed packages (labeled demo), four-week
  plan, FAQ, CTA, footer with disclaimer
- Exam guide (`/exam`): source-driven facts with source URLs and last-reviewed dates, upcoming test
  dates (auto-hidden when expired), official links, FAQs
- Free diagnostic (`/practice`): 12 original questions (3 per topic) with a real Express API —
  server-side grading, idempotent submission, per-topic breakdown and answer explanations.
  Visual questions (figure matrices, Latin squares) render as original accessible SVG.

## Diagnostic API

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/diagnostic/questions` | Questions without answer keys |
| POST | `/api/diagnostic/attempts` | Start an attempt |
| POST | `/api/diagnostic/attempts/:id/submit` | Submit answers, graded server-side (idempotent) |
| GET | `/api/diagnostic/attempts/:id/result` | Fetch a graded result |

Attempts are stored **in memory only** (demo mode) — restarting the server clears them. Replace with
Firestore before production.

## Configuration

See `.env.example` files. No secrets are committed.

## Roadmap (later phases)

- Authentication (Firebase Auth), student dashboard, course player
- Full mock exam engine (section timers, question navigator, transactional grading)
- Razorpay test-mode checkout, orders, entitlements
- Admin CMS (courses, questions, products, orders, enquiries, audit log)
- Firebase security rules, tests, SEO/structured data, deployment guide

## Official sources

- https://www.d-mat.de/en/dmat-in-india/
- https://aps-india.de/dmat/
- https://www.d-mat.de/en/this-is-how-the-dmat-is-structured/
- https://www.d-mat.de/en/faq-graduate-students-india/
