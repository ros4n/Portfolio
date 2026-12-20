// Single source of truth for every fact shown on the site.
// Everything here is consistent with the public repositories at github.com/ros4n.

export const profile = {
  name: "Roshan Poudel",
  handle: "ros4n",
  role: "Full-stack developer and Computer Engineering student",
  // First-viewport statement: what he builds, in plain terms.
  statement: "I build full-stack web apps, end to end.",
  supporting:
    "React and Next.js front ends, Django and Node back ends, PostgreSQL underneath. Most of my recent work is real-time features, AI-assisted tooling, and data pipelines, and every project below is a repository you can open and run.",
  email: "roshanp2196@gmail.com",
  github: "https://github.com/ros4n",
};

export const nav = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const about = [
  "I'm a Computer Engineering student who spends most of my time building web applications. I like owning a project from the database schema up to the interface, and I've done that across a handful of real apps: auth and roles, real-time updates, background jobs, vector search, OCR, and deploys.",
  "I'm comfortable moving between a React or Next.js front end and a Django REST or Express API, and I reach for PostgreSQL by default. Lately I've been working with row-level security, Supabase realtime, and retrieval-augmented generation on top of pgvector.",
  "I'm looking for internships or a junior full-stack role where I can keep shipping and learn from people who've done it longer.",
];

// Ordered most-substantial first. `featured` projects get more room in the layout.
export const projects = [
  {
    name: "Sides",
    flow: [
      "Drag a player to another team",
      "Write lands in Postgres",
      "Row-level security checks who may see it",
      "Realtime updates every viewer's board",
    ],
    year: "2026",
    featured: true,
    tagline: "Private futsal games, organised.",
    description:
      "Invite-only pickup games with live team shuffling: drag players between teams on a board that updates in real time for everyone watching. Games are private at the database level (people who aren't on the list can't see, find, or open them), enforced with PostgreSQL row-level security, not just the UI. Adds a friend network and web-push reminders for invites, roster changes, and kickoff.",
    tech: ["Next.js 16", "TypeScript", "Supabase", "Postgres RLS", "Realtime", "Web Push", "Tailwind"],
    links: [
      { label: "Live", href: "https://sides-rho.vercel.app" },
      { label: "Source", href: "https://github.com/ros4n/Sides" },
    ],
  },
  {
    name: "Snappy",
    flow: [
      "Camera shot or PDF",
      "OpenCV.js: perspective, deskew, contrast",
      "RapidOCR on the server, Tesseract.js fallback",
      "Detected fields, editable",
      "Saved profile fills the form",
    ],
    year: "2026",
    featured: true,
    tagline: "Scan a document, fill the form.",
    description:
      "Capture a document from the camera or upload a PDF, clean it up on device (OpenCV.js perspective correction, deskew, contrast), then extract text with server-side OCR (RapidOCR on ONNX Runtime) with an on-device Tesseract.js fallback. Detected fields are editable, and a saved profile auto-fills forms via semantic field matching. Installable PWA.",
    tech: ["React 19", "TypeScript", "Django REST", "RapidOCR", "OpenCV.js", "PDF.js", "PostgreSQL"],
    links: [
      { label: "Live", href: "https://documentai-frontend-orpin.vercel.app" },
      { label: "Source", href: "https://github.com/ros4n/DocumentAI" },
    ],
  },
  {
    name: "ManageAI",
    flow: [
      "You send a message",
      "Gemini embeds it",
      "pgvector cosine search over past exchanges",
      "Matches go in as context",
      "Groq model answers, exchange is stored",
    ],
    year: "2026",
    featured: true,
    tagline: "A chat that remembers.",
    description:
      "Every exchange is embedded and stored in PostgreSQL with pgvector, then retrieved by cosine similarity and fed back as context before the next answer: retrieval-augmented generation over your own history. Switches between Llama 3.3 70B, Mixtral, and Gemma via Groq, uses Gemini for embeddings, and generates study flashcards and PDF exports from saved memories.",
    tech: ["React", "Django REST", "Postgres + pgvector", "Groq", "Gemini", "RAG"],
    links: [
      { label: "Source", href: "https://github.com/ros4n/ManageAI" },
    ],
  },
  {
    name: "FolderPal",
    year: "2026",
    featured: true,
    flow: [
      "Start a named work session on watched folders",
      "File creates, edits, renames and deletes are recorded",
      "Folder contracts flag rule violations",
      "Delivery gate proposes renames and quarantine moves",
      "Export a signed PDF with a hash manifest",
    ],
    tagline: "See what changed, and prove it.",
    description:
      "A Windows desktop app that records file changes during a work session and checks watched folders against rules you define: filename patterns, allowed extensions, size, folder depth, duplicate content. Live monitoring uses the NTFS USN change journal and falls back to the standard filesystem watcher. Sessions can be rolled back from a snapshot, and a finished session exports as a PDF with a companion manifest of file hashes and an Ed25519 signature.",
    tech: ["Rust", "Tauri", "Svelte", "TypeScript", "SQLite", "NTFS USN journal"],
    links: [
      { label: "Source", href: "https://github.com/ros4n/FolderPal" },
    ],
  },
  {
    name: "Real-Time Bidding System",
    year: "2026",
    featured: false,
    tagline: "Auctions with accounts and roles.",
    description:
      "An auction platform with JWT authentication and role-based access: a React front end over an Express 5 API backed by PostgreSQL, with bcrypt-hashed credentials and role middleware separating what bidders and sellers can do.",
    tech: ["React 19", "Vite", "Express 5", "PostgreSQL", "JWT"],
    links: [
      { label: "Source", href: "https://github.com/ros4n/Real-Time-Bidding-System" },
    ],
  },
  {
    name: "Airline Delay Data Pipeline",
    year: "2026",
    featured: false,
    tagline: "ETL and analysis on US flight delays.",
    description:
      "An end-to-end pipeline in a Jupyter notebook: load raw airline delay data, standardise and clean it, engineer features (total delay, on-time flag, severity buckets), export a clean dataset, and generate six charts. Surfaces seasonal and per-carrier patterns: summer months and late-aircraft knock-on delays are the clearest.",
    tech: ["Python", "pandas", "NumPy", "seaborn", "Jupyter"],
    links: [
      { label: "Source", href: "https://github.com/ros4n/Data-Pipeline" },
    ],
  },
  {
    name: "Todo App",
    year: "2026",
    featured: false,
    tagline: "Full-stack task manager.",
    description:
      "A straightforward CRUD app: create, edit, complete, and delete tasks from a React front end talking to a Django REST Framework API. Small on purpose: a clean reference for wiring a React client to a DRF backend.",
    tech: ["React", "Django REST", "SQLite"],
    links: [
      { label: "Source", href: "https://github.com/ros4n/Todo-Using-React" },
    ],
  },
];

// What each layer of the stack is built with, and which projects use it.
// Every entry is taken from the project descriptions above.
export const layers = [
  { name: "Interface", stack: "React, Next.js, TypeScript, Tailwind", used: "Sides, Snappy, ManageAI, Bidding, Todo" },
  { name: "API", stack: "Django REST, Express, Supabase Edge Functions", used: "Snappy, ManageAI, Bidding, Todo, Sides" },
  { name: "Data", stack: "PostgreSQL, pgvector, row-level security", used: "Sides, ManageAI, Bidding, Snappy" },
];

// Grouped, no ratings. Every item is backed by a project above.
export const skills = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "Python", "Rust", "SQL"] },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Svelte", "Tailwind CSS", "Vite", "Radix UI", "PWA / service workers"],
  },
  {
    group: "Backend",
    items: ["Django REST Framework", "Node.js", "Express", "REST APIs", "JWT auth", "Tauri desktop apps"],
  },
  {
    group: "Data & AI",
    items: [
      "PostgreSQL",
      "SQLite",
      "pgvector",
      "Supabase",
      "RAG / vector search",
      "Groq & Gemini APIs",
      "OCR (Tesseract, RapidOCR)",
      "pandas / seaborn",
    ],
  },
  {
    group: "Tooling & infra",
    items: ["Git", "Docker", "Vercel", "Render", "Supabase Edge Functions"],
  },
];
