# Portfolio

Single-page portfolio for Roshan Poudel. Content lives in one module, `src/data/site.js`.
See `PRODUCT.md` for product truth and `DESIGN.md` for the visual system.

## Stack

- React 19 and Vite
- Tailwind CSS v4 (tokens in `src/index.css`)
- Archivo, Geist and JetBrains Mono via Fontsource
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
  data/site.js     profile, projects, skills: the only place content is edited
  lib/             the same content as JSON endpoints and as SQL tables
  components/      page sections, the layer switch, and demos/ (project miniatures)
  figures/         the LiveBid drawing, on the Hairline kernel in vendor/
  views/           the API and Data layers
  hooks/           useAscent (the opening scene), useStickyTop (stacking panels), useLayer, useTheme, useScrollSpy
public/            captures, the opening scene's slabs (stack/) and the social preview image
```

Deployed on Vercel from this directory; a push to `main` triggers the deploy.
