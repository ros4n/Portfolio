# Portfolio

Single-page portfolio for Roshan Poudel. Content lives in one module, `src/data/site.js`.
See `PRODUCT.md` for product truth and `DESIGN.md` for the visual system.

## Stack

- React 19 and Vite
- Tailwind CSS v4 (tokens in `src/index.css`)
- Geist, Instrument Serif and JetBrains Mono via Fontsource
- lucide-react icons

## Scripts

```
npm run dev      # local dev server
npm run build    # production build to dist/
npm run lint
```

## Layout

```
src/
  data/site.js     profile, projects (with trace flows), skills
  components/      Nav, Hero, Work, About, Skills, Contact, Footer, ThemeToggle
  hooks/           useTheme, useScrollSpy
```

Deployed on Vercel from this directory; a push to `main` triggers the deploy.
