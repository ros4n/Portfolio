# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: technical recruiters, hiring managers, and potential collaborators evaluating
Roshan Poudel for internships, junior full-stack roles, or project work. They arrive from a
GitHub profile, a job application, or a referral, usually skim on desktop, and want to
answer one question quickly: can this person build and ship real software end to end?

## Product Purpose

A single-page personal portfolio for Roshan Poudel. It presents who he is, the projects he
has actually built, and the technologies he works with, and gives one clear way to make
contact. Success is a visitor leaving with an accurate picture of his ability and a low-
friction path to reach out.

## Positioning

Grounded over aspirational: every project shown is a real, inspectable repository (several
deployed), described in concrete mechanism terms rather than buzzwords. The site's value is
verifiable substance, not a personal brand.

## Operating Context

Consumed in a browser, desktop and mobile. Deployed on Vercel from the `portfolio/`
subdirectory of the GitHub repo `ros4n/Portfolio`; a push to `main` triggers the deploy.
Content is maintained by hand in a single data module.

## Capabilities and Constraints

- Static single-page site: hero, work, about, skills, contact, footer, with in-page anchor
  navigation and a light/dark theme toggle (dark by default).
- Stack: React 19, Vite, Tailwind CSS v4, plus a deliberate interactive layer — `three` /
  `@react-three/fiber` for a decorative WebGL backdrop (lazy-loaded), GSAP for hero and
  scroll motion, and Lenis for smooth scroll. No router needed (single page).
- Every effect degrades: `prefers-reduced-motion` restores native scroll, a static
  backdrop and the native cursor; the backdrop also falls back to CSS if WebGL is absent.
- No backend, no forms, no analytics.
- All project and skill content must be consistent with the public repositories at
  github.com/ros4n and must not be embellished.

## Brand Commitments

- Name shown in full: **Roshan Poudel**. GitHub handle: **ros4n**.
- Role: full-stack developer and Electronics and Computer Engineering student.
- Voice: plain, precise, understated. No hype, no invented seniority, no filler
  ("building the future", "3 AM debugging", "quantum computing").
- Visual direction: dark editorial by default (near-black canvas, one indigo accent),
  oversized Archivo display headings, thin hairline rules, generous negative space, a
  sticky rail beside the content column. Interactive but not decorative-for-its-own-sake:
  a WebGL point-cloud backdrop, GSAP scroll reveals, a themed once-per-session intro, a
  custom cursor. Light remains a first-class toggle. Reference lane: Brittany Chiang for
  information architecture, Bruno Simon / Jesse Zhou for the interactive surface.

## Evidence on Hand

Verified from GitHub (github.com/ros4n) on 2026-09-07:

- **Sides**: private futsal game organiser; PWA + marketing site. Next.js 16 (App Router,
  TypeScript, Turbopack), Supabase (Postgres + Row-Level Security, Realtime, Auth, Storage,
  Edge Functions, pg_cron), Tailwind v4, Radix, @dnd-kit, hand-written service worker + Web
  Push. Live: https://sides-rho.vercel.app · Repo: github.com/ros4n/Sides
- **Snappy** (repo: DocumentAI): document scanning + OCR + AI-assisted form filling PWA.
  React 19 + TypeScript + Vite + Tailwind 4 + Radix + PDF.js + Tesseract.js + OpenCV.js;
  Django 6 + DRF; RapidOCR (ONNX Runtime) + PyMuPDF; PostgreSQL. Vercel + Render.
  Live: https://documentai-frontend-orpin.vercel.app · Repo: github.com/ros4n/DocumentAI
- **ManageAI**: AI chat with persistent memory: every exchange embedded into Postgres +
  pgvector, retrieved by cosine similarity as RAG context. Multi-model via Groq (Llama 3.3
  70B, Llama 3.1 8B, Mixtral 8x7B, Gemma 2 9B), Gemini embeddings, flashcard generation,
  PDF export. React (Vite) + Django 6 + DRF. Demo video on Google Drive.
  Repo: github.com/ros4n/ManageAI
- **Real-Time-Bidding-System**: auction platform. React 19 + Vite + Tailwind 4 + React
  Router + Axios front end; Express 5 + PostgreSQL (pg) + JWT + bcrypt API with role-based
  middleware. Repo: github.com/ros4n/Real-Time-Bidding-System
- **Data-Pipeline**: "Airline Delay Data Pipeline": end-to-end ETL + EDA of US airline
  delay data. Python, pandas, NumPy, seaborn, Jupyter. Feature engineering (total delay,
  on-time flag, severity buckets), cleaned dataset export, six generated charts.
  Repo: github.com/ros4n/Data-Pipeline
- **Todo-Using-React**: full-stack task manager. React + Axios front end; Django REST
  Framework; SQLite. Repo: github.com/ros4n/Todo-Using-React

Contact: email **roshanp2196@gmail.com** (from the previous site's mailto link);
GitHub **github.com/ros4n**. No verified LinkedIn, X/Twitter, phone, or location. The
user chose to omit these and none may be invented. GitHub avatar is a default identicon,
not a photo, so no portrait is used.

## Product Principles

1. Show, don't claim: describe each project by what it actually does and how.
2. One source of truth: identity, projects, and skills are defined once and never
   contradict across sections.
3. Never embellish: no invented experience, metrics, roles, or credentials.
4. Respect the skim: the visitor's core question is answered in the first viewport;
   depth is available but never required.
5. Stay out of the way: the interface is quiet so the work is what's remembered.

## Accessibility & Inclusion

WCAG 2.1 AA as a baseline: text contrast ≥ 4.5:1 (≥ 3:1 for large text) in both themes,
full keyboard navigation with visible focus, honoured `prefers-reduced-motion`, semantic
landmarks and heading order, and a respected `prefers-color-scheme` default.
