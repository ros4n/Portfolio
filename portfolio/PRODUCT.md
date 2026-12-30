# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: developers, potential collaborators, and anyone curious about Roshan Poudel's
work. They arrive from a GitHub profile, a shared link, or a referral, usually skim on desktop, and want to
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
- Stack: React 19, Vite, Tailwind CSS v4. No WebGL or animation libraries. The hero is a scroll-driven scene of three image layers, and the LiveBid panel has an SVG drawing that answers the pointer; both respect `prefers-reduced-motion`.
- The same content is available in two other layers, both generated from `src/data/site.js`:
  static JSON under `/v1/` (written by a plugin in `vite.config.js`), and SQL tables in an
  in-browser SQLite database (sql.js, downloaded only when the Data layer is opened).
  Link to a layer with `?layer=api` or `?layer=data`.
- No backend, no forms, no analytics.
- All project and skill content must be consistent with the public repositories at
  github.com/ros4n and must not be embellished.

## Brand Commitments

- Name shown in full: **Roshan Poudel**. GitHub handle: **ros4n**.
- Role: full-stack developer and Computer Engineering student.
- Voice: plain, precise, understated. No hype, no invented seniority, no filler
  ("building the future", "3 AM debugging", "quantum computing").
- Visual direction: a machine you can open. Full-screen scenes, each in its own colour, wide heavy type, numbered "how it works" traces for featured projects. See `DESIGN.md`.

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
- **Habit Watch** (checked 2026-12-26): webcam app that notices nail biting, hair pulling and brow
  pulling. Desktop app in Python with PySide6 and MediaPipe; hair model trained in PyTorch on public
  Kaggle data; browser version in plain JavaScript with ONNX Runtime. The 91% figure is pulls of 3+
  seconds at the standard setting, on 4 people kept out of training, with 48 false warnings an hour
  because they touch their hair all the time. Keep the note about false warnings next to it. The nail
  model used research-only photos. Live: https://habit-watch-demo.vercel.app · Repo: github.com/ros4n/habit-watch
- **Mailroom** (checked 2026-12-26): all Gmail accounts in one inbox, running on the user's own
  computer. React 19 + Vite; Node 24 + Express 5; Node's built-in SQLite with full-text search;
  IMAP (ImapFlow) and SMTP (Nodemailer); app password or Google OAuth sign-in. No hosted version
  by design, so the site links to source only. The Today, Waiting and New senders lists were not
  in the public repo on that date, so the site leaves them out. Repo: github.com/ros4n/mailroom
- **AnalyzeAI** (checked 2026-12-30): sales reports for small shops from a CSV. A team project with
  Prashant Kafle, Santosh Khadka and Sushil Bhatta; always credit them. React 19 + FastAPI + LangGraph,
  six agents, OpenAI, Postgres + pgvector, PDF by WeasyPrint. Figures are calculated by ordinary code,
  and no report is made when the total does not match the file. Roshan's part, from the git history:
  the report, file chat, sign-in and API keys, cancelling a run, deployment and the current design.
  Live: https://multiagent-analyst.vercel.app · Repo: github.com/prashant7738/multiagent-analyst
- **ManageAI**: AI chat with persistent memory: every exchange embedded into Postgres +
  pgvector, retrieved by cosine similarity as RAG context. Multi-model via Groq (Llama 3.3
  70B, Llama 3.1 8B, Mixtral 8x7B, Gemma 2 9B), Gemini embeddings, flashcard generation,
  PDF export. React (Vite) + Django 6 + DRF. Demo video on Google Drive.
  Repo: github.com/ros4n/ManageAI
- **LiveBid** (checked 2026-12-23; replaces Real-Time-Bidding-System, whose repo now returns
  404): real-time auctions, built with Prashant Kafle. React 19 + Vite + Tailwind 4; Django 6 +
  DRF + Channels; SQLAlchemy Core on PostgreSQL. One WebSocket room per auction, and the auction
  row is locked while a bid is checked. Repo: github.com/ros4n/LiveBid. Deployed at
  https://live-bid-flax.vercel.app, but its API returned 500 for the auction list on that date,
  and again on 2026-12-26, so the site links to source only. Add the live link once it works.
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
