// Single source of truth for every fact shown on the site.
// Everything here is consistent with the public repositories at github.com/ros4n.

export const profile = {
  name: "Roshan Poudel",
  handle: "ros4n",
  role: "Full-stack developer and Computer Engineering student",
  // First-viewport statement: what he builds, in plain terms.
  statement: "I build web apps from the database up",
  supporting:
    "I'm Roshan, a full-stack developer and Computer Engineering student. I work mostly in React, Django and PostgreSQL, and the code for every project here is public.",
  email: "roshanp2196@gmail.com",
  github: "https://github.com/ros4n",
  cv: "/Roshan_Poudel_CV.pdf",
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
];

// One LiveBid bid, down the stack and back. `layer` indexes `layers` below.
export const journey = [
  { layer: 0, text: "Someone places a bid" },
  { layer: 1, text: "The auction's WebSocket room checks who is bidding" },
  { layer: 2, text: "Postgres locks the auction row and records the bid" },
  { layer: 1, text: "The room broadcasts the new price" },
  { layer: 0, text: "Everyone watching sees it" },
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
    featured: true,
    tagline: "Private futsal games, organised.",
    description:
      "Pickup games you can only see if you're invited, enforced by PostgreSQL row-level security rather than the UI. Organisers drag players between teams and everyone watching sees the board move. Push notifications cover invites, roster changes and kickoff.",
    tech: ["Next.js 16", "TypeScript", "Supabase", "Postgres RLS", "Realtime", "Web Push", "Tailwind"],
    demo: "sides",
    links: [
      { label: "Live", href: "https://sides-rho.vercel.app" },
      { label: "Source", href: "https://github.com/ros4n/Sides" },
    ],
  },
  {
    name: "AnalyzeAI",
    flow: [
      "Upload a CSV from a till or spreadsheet",
      "An agent works out which column is the date, the amount and the item",
      "Plain code adds up the sales, with no AI in the sums",
      "The total is added again from the original file",
      "Only if both agree is a PDF report written",
    ],
    featured: true,
    tagline: "Sales reports that check themselves.",
    description:
      "Shops upload a sales file and get a clear report, then ask questions about it in chat. Six agents share the work, and a report is only made if its total matches the file. Built with Prashant Kafle, Santosh Khadka and Sushil Bhatta. My part includes the report, the file chat, sign-in, deployment and the current design.",
    tech: ["React 19", "FastAPI", "LangGraph", "OpenAI", "pandas", "Postgres + pgvector", "WeasyPrint"],
    demo: "bill",
    links: [
      { label: "Live", href: "https://multiagent-analyst.vercel.app" },
      { label: "Source", href: "https://github.com/prashant7738/multiagent-analyst" },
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
    featured: true,
    tagline: "Scan a document, fill the form.",
    description:
      "Photograph a form or upload a PDF, and Snappy straightens it, reads the text and fills the fields from your saved profile. Clean-up runs on the device, and OCR falls back to the device when the server is unavailable.",
    tech: ["React 19", "TypeScript", "Django REST", "RapidOCR", "OpenCV.js", "PDF.js", "PostgreSQL"],
    demo: "scan",
    links: [
      { label: "Live", href: "https://documentai-frontend-orpin.vercel.app" },
      { label: "Source", href: "https://github.com/ros4n/DocumentAI" },
    ],
  },
  {
    name: "Habit Watch",
    flow: [
      "MediaPipe finds your face and hands in the webcam picture",
      "Fingertips are checked against your mouth, brows and hair",
      "A small network reads the last two seconds of movement",
      "A timer waits until the hand has stayed there",
      "It tells you to put your hand down",
    ],
    featured: true,
    tagline: "Notices nail biting and hair pulling.",
    description:
      "Watches your webcam and tells you when your hand settles at your mouth, brows or hair. I trained the hair pulling model on public recordings. On people it had never seen, it caught 91% of pulls of three seconds or more, but scratching or fixing your hair can still set it off. The video stays on your device.",
    tech: ["Python", "PyTorch", "MediaPipe", "PySide6", "JavaScript", "ONNX Runtime"],
    demo: "habit",
    links: [
      { label: "Live", href: "https://habit-watch-demo.vercel.app" },
      { label: "Source", href: "https://github.com/ros4n/habit-watch" },
    ],
  },
  {
    name: "Mailroom",
    flow: [
      "Gmail pushes new mail over IMAP",
      "SQLite on your computer stores and indexes it",
      "Scripts, forms and tracking pixels are removed",
      "Every account shows in one inbox",
      "Your reply goes out from the address the mail came to",
    ],
    featured: true,
    tagline: "Every Gmail account, one inbox.",
    description:
      "A mail app that runs on your own computer and talks to Gmail directly, with no server in between. Each account is a tab, and the window takes that account's colour, so you always know which address you are replying from. It also has undo send, send later, snooze and instant search.",
    tech: ["React 19", "Node.js", "Express", "SQLite", "IMAP", "SMTP", "OAuth"],
    demo: "mail",
    links: [
      { label: "Source", href: "https://github.com/ros4n/mailroom" },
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
    featured: true,
    tagline: "A chat that remembers.",
    description:
      "Every exchange is embedded and stored in Postgres, so the next answer can draw on anything you said before. You can switch between Llama, Mixtral and Gemma models, and turn saved memories into flashcards or a PDF.",
    tech: ["React", "Django REST", "Postgres + pgvector", "Groq", "Gemini", "RAG"],
    demo: "memory",
    links: [
      { label: "Source", href: "https://github.com/ros4n/ManageAI" },
    ],
  },
  {
    name: "FolderPal",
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
      "A Windows app that records file changes during a work session and checks folders against rules you set for names, types, size and duplicates. A session can be rolled back from a snapshot or exported as a signed report.",
    tech: ["Rust", "Tauri", "Svelte", "TypeScript", "SQLite", "NTFS USN journal"],
    demo: "folder",
    links: [
      { label: "Source", href: "https://github.com/ros4n/FolderPal" },
    ],
  },
  {
    name: "LiveBid",
    featured: true,
    flow: journey.map((step) => step.text),
    demo: "layers",
    tagline: "Live auctions, built with Prashant Kafle.",
    description:
      "Each auction has its own WebSocket room, so a new bid reaches everyone watching. The server locks the auction row while it checks a bid against the current price, the clock and the bidder's balance.",
    tech: ["React 19", "Django REST", "Django Channels", "SQLAlchemy Core", "PostgreSQL"],
    links: [
      { label: "Source", href: "https://github.com/ros4n/LiveBid" },
    ],
  },
  {
    name: "Airline Delay Data Pipeline",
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
  { name: "Interface", stack: "React, Next.js, TypeScript, Tailwind", used: "Sides, AnalyzeAI, Snappy, Mailroom, ManageAI, LiveBid and Todo",
    note: "In Sides, drag a player between teams and everyone watching sees the board move." },
  { name: "API", stack: "Django REST, Channels, FastAPI, Edge Functions", used: "Snappy, ManageAI, LiveBid, Todo, AnalyzeAI and Sides",
    note: "In LiveBid, each auction has its own WebSocket room, so a new bid reaches everyone watching." },
  { name: "Data", stack: "PostgreSQL, pgvector, row-level security", used: "Sides, AnalyzeAI, ManageAI, LiveBid and Snappy",
    note: "In Sides, Postgres row-level security decides who can see a game, not the interface." },
];

// Grouped, no ratings.
export const skills = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "Python", "Rust", "SQL"] },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Svelte", "Tailwind CSS", "Vite", "Radix UI", "PWA / service workers"],
  },
  {
    group: "Backend",
    items: ["Django REST Framework", "Django Channels", "FastAPI", "Node.js", "Express", "REST APIs", "JWT auth", "Tauri desktop apps"],
  },
  {
    group: "Data & AI",
    items: [
      "PostgreSQL",
      "SQLite",
      "pgvector",
      "Supabase",
      "RAG / vector search",
      "LangGraph",
      "OpenAI, Groq & Gemini APIs",
      "PyTorch",
      "MediaPipe",
      "OCR (Tesseract, RapidOCR)",
      "pandas / seaborn",
    ],
  },
  {
    group: "Tooling & infra",
    items: ["Git", "Docker", "Vercel", "Render", "Supabase Edge Functions"],
  },
];
