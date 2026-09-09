# Roshan Poudel — portfolio

Single-page portfolio for Roshan Poudel (`github.com/ros4n`). A dark editorial layout
with a WebGL backdrop and GSAP scroll motion; content is a single source of truth in
`src/data/site.js` and stays consistent with the public repositories.

## Stack

- **React 19** + **Vite 7**
- **Tailwind CSS v4** (`@theme inline` design tokens in `src/index.css`)
- **three** + **@react-three/fiber** — the decorative point-cloud backdrop, lazy-loaded
- **GSAP** + **@gsap/react** — hero and scroll reveals
- **Lenis** — smooth scroll, synced to the GSAP ticker

All authored motion is disabled under `prefers-reduced-motion`, which restores native
scroll, a static gradient backdrop and the native cursor.

## Scripts

```bash
npm run dev       # Vite dev server on :5173
npm run build     # production build to dist/
npm run preview   # serve the production build on :4173
npm run lint      # eslint (flat config, react-hooks + react-refresh)
```

## Layout

```
src/
  main.jsx                 entry
  index.css                design tokens + base + component CSS (cursor, loader, backdrop)
  data/site.js             single source of truth: profile, nav, projects, skills
  App.jsx                  composition: loader, backdrop, cursor, rail + content shell
  lib/
    gsap.js                registers ScrollTrigger once
    useLenis.js            smooth scroll wired into the GSAP ticker
    useReducedMotion.js    prefers-reduced-motion tracker
    useAnchorScroll.js     delegated #anchor handling (Lenis or native + focus)
  three/
    Backdrop.jsx           <Canvas> + shader point cloud (pointer / scroll reactive)
  hooks/
    useTheme.js            light/dark with explicit override, dark default
    useScrollSpy.js        active-section tracking for the nav
  components/
    Loader, Cursor, ScrollProgress, Header, SideRail, Hero, Section, Reveal,
    Work, About, Skills, Contact, Footer, ThemeToggle
```

## Deploy

Vercel builds from this `portfolio/` subdirectory of `ros4n/Portfolio`; a push to `main`
triggers the deploy.
