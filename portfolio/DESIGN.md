# Design

<!-- impeccable:design-schema 1 -->

Recorded from the built site after the 2026-09 interactive revision. This describes what
shipped; `PRODUCT.md` owns product truth, this file owns the visual and motion system.

## Direction

**Dark editorial index that is also a small technical demo.** The site still reads as a
well-set contents page — a name, then the work — but the surface now carries depth and
motion so a front-end / creative-dev reader sees the craft rather than only reading about
it. Reference lane: Brittany Chiang (information architecture, the sticky rail) crossed
with Bruno Simon / Jesse Zhou (WebGL, a themed intro, personality). The content discipline
is unchanged: real repos, concrete mechanism, no invented seniority.

## Mode

Persuade. Within the first viewport the visitor knows what Roshan does and how to reach
him; every project then earns belief by linking to an inspectable repo and, where one
exists, a live deployment.

## Palette

Dark is the brand default; light is a supported toggle (persisted to `localStorage`, and
`prefers-color-scheme: light` is respected when the visitor has not chosen). Semantic
custom properties on `:root` in `src/index.css`, overridden by `@media (prefers-color-scheme)`
and an explicit `[data-theme]`, exposed to Tailwind via `@theme inline`.

| Token        | Dark      | Light     | Role                                    |
| ------------ | --------- | --------- | -------------------------------------- |
| `--canvas`   | `#08090d` | `#fcfcfd` | Page background                        |
| `--surface`  | `#0f1016` | `#f4f4f6` | Reserved raised ground                 |
| `--ink`      | `#edeef2` | `#0b0b0d` | Primary text, display headings         |
| `--muted`    | `#9092a0` | `#5a5b66` | Secondary text, metadata (AA on canvas)|
| `--line`     | `#22232e` | `#e5e5ea` | All structural rules and dividers      |
| `--faint`    | `#14151c` | `#f2f2f4` | Reserved hover ground                  |
| `--accent`   | `#6f8bff` | `#2b45ff` | Links, active nav, selection, backdrop |

Colour strategy: **restrained**. Neutrals plus one indigo accent; the accent never fills a
region, it only marks links, the active nav item, `::selection`, and the backdrop
particles. A fixed SVG film-grain sits over everything at 2.5% opacity.

## Type

One family, `Archivo` (Google Fonts, 400–800), for display and body. Display headings use
800 with tight tracking; `JetBrains Mono` (400/500) is used for metadata: project years,
tech tags, nav labels, the section index, and the intro log.

- **Hero** (`h1`): `clamp(2.6rem, 7vw, 5.25rem)`, weight 800, `line-height` 1.02,
  `letter-spacing` -0.04em, `max-width` 16ch. Rises in word by word on load, then
  parallax-fades on scroll.
- **Section headings** (`h2`): `clamp(1.6rem, 3.2vw, 2.3rem)`, weight 700, -0.03em; sticky
  in the left column at `lg`, preceded by a mono index (`01`–`04`).
- **Project titles** (`h3`): 1.25–1.9rem (featured larger), weight 700, -0.025em.
- **Body**: 15–16px, `line-height` 1.65, measure ≤ 62ch.
- **Metadata / tech / nav**: mono, 11–12px, uppercase where it is a label.

## Layout

- `.u-container`: `max-width` 82rem, side padding `clamp(1.25rem, 5vw, 4rem)`.
- **`lg` and up**: a two-column shell — a sticky full-height left rail
  (`src/components/SideRail.jsx`: name, role, statement, vertical scrollspy nav whose rule
  grows for the active section, socials, theme toggle) beside a scrolling content column.
- **Below `lg`**: the rail is replaced by a compact fixed header
  (`src/components/Header.jsx`: wordmark, theme toggle, horizontal scrollspy nav).
- **Hero**: `min-height` ~viewport, content vertically centred.
- **Sections** (`src/components/Section.jsx`): a top hairline, a mono index and sticky
  `h2` on the left, content on the right. Collapses to one column below `lg`.
- **Work**: a plain list of `<article>` rows separated by hairlines — index, name + year,
  tagline, description, mono tech chips, then inline links. On `lg`, hovering the list
  dims the other rows. No cards, no shadows.

## Structure & elevation

Depth is carried by 1px hairline rules and the WebGL backdrop. No shadows, no filled
containers. Radii appear only on the favicon, the focus ring, and the tech chips.

## Backdrop

`src/three/Backdrop.jsx` — a full-viewport `<Canvas>` fixed behind the content
(`z-index: 0`, `pointer-events: none`, `aria-hidden`). ~2800 points (1500 on small
screens) on a jittered spherical shell, drawn by a custom `ShaderMaterial`: organic drift
on `uTime`, a screen-space push away from `uPointer` (lerped), and a `uScroll` term that
expands the radius and fades alpha as the visitor leaves the hero. Additive blending on
dark, normal blending on light; colour read live from `--accent`. The chunk (`three` +
`@react-three/fiber`, ~240 kB gzip) is lazy-loaded after the page is interactive. Falls
back to a CSS radial-gradient on reduced motion, WebGL context loss, or a render error.

## Motion

- **Smooth scroll**: Lenis, its `raf` driven by the GSAP ticker so `ScrollTrigger` stays
  in sync (`src/lib/useLenis.js`).
- **Intro**: a once-per-session build-log panel counts to 100 while log lines print, then
  wipes up. Scroll is locked while it is visible; skippable with Esc or a button.
- **Hero**: words rise from a clipped mask on load; supporting line and CTAs fade up;
  the whole block parallax-fades as it scrolls away (`scrub`).
- **Reveals** (`src/components/Reveal.jsx`): each section fades and lifts in once on
  entering the viewport. An IntersectionObserver drives it; a passive scroll/resize sweep
  is the failsafe so a fast jump can never leave content invisible, and teardown always
  clears the hidden state.
- **Scroll progress**: a 2px accent bar at the top of the viewport.
- **Cursor** (`src/components/Cursor.jsx`): a ring that lerps toward the pointer with a
  1:1 dot, growing over interactive elements. Fine pointers only; the native cursor is
  untouched otherwise.

Everything above is disabled under `prefers-reduced-motion: reduce`: native scroll, no
intro, static gradient backdrop, native cursor, sections rendered plainly.

## Browser surfaces

Themed from the palette: `::selection` (accent ground), custom scrollbar (hairline thumb
with a canvas-coloured inset border), `:focus-visible` (2px accent outline, 3px offset),
editorial link underlines (accent, 35%-opacity rule that fills on hover), and
`<meta name="theme-color">` / `color-scheme` set for both themes.

## Accessibility

WCAG 2.1 AA baseline. `--muted` clears 4.5:1 on `--canvas` in both themes; accent clears
AA. Skip link, semantic landmarks and heading order, keyboard-operable nav and toggle with
visible focus, anchor links move focus to their target, `prefers-color-scheme` respected
by default, `prefers-reduced-motion` fully honoured, the backdrop is inert to assistive
tech.

## Files

```
src/
  index.css              tokens (@theme inline), base, .u-container / .u-link,
                         cursor / loader / backdrop / scroll-progress CSS
  data/site.js           single source of truth: profile, nav, projects, skills
  App.jsx                composition: loader, backdrop, cursor, rail + content shell
  lib/                   gsap, useLenis, useReducedMotion, useAnchorScroll
  three/Backdrop.jsx     WebGL point cloud
  hooks/                 useTheme (dark default), useScrollSpy
  components/            Loader, Cursor, ScrollProgress, Header, SideRail, Hero,
                         Section, Reveal, Work, About, Skills, Contact, Footer, ThemeToggle
```

The direction contract for this build is the HTML comment at the top of `<body>` in
`index.html`.
