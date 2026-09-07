# Design

<!-- impeccable:design-schema 1 -->

Recorded from the built site after the 2026-09 redesign. This describes what shipped;
`PRODUCT.md` owns product truth, this file owns the visual system.

## Direction

**Editorial index.** The site reads like a well-set contents page: a name, then the work,
in plain sight. It deliberately refuses the previous version's dark "code editor" costume —
no fake terminal, no macOS window chrome, no gradient text, no skill-percentage bars, no
invented seniority. User-pinned aesthetic: *modern editorial minimal*.

## Mode

Persuade. The visitor (recruiter, collaborator) must, within the first viewport, know what
Roshan does and how to reach him; every project then earns belief by linking to an
inspectable repo and, where one exists, a live deployment.

## Palette

Near-white paper / near-black, one ink-blue accent. Semantic CSS custom properties defined
on `:root` in `src/index.css`, flipped by `@media (prefers-color-scheme)` and an explicit
`[data-theme]` override, exposed to Tailwind via `@theme inline`.

| Token        | Light     | Dark      | Role                                   |
| ------------ | --------- | --------- | -------------------------------------- |
| `--paper`    | `#fcfcfc` | `#0b0b0b` | Page background                        |
| `--ink`      | `#0b0b0b` | `#f4f4f3` | Primary text, display headings         |
| `--muted`    | `#6b6b6b` | `#9b9b9b` | Secondary text, metadata (AA on paper) |
| `--hairline` | `#e3e3e3` | `#2f2f2f` | All structural rules and dividers      |
| `--faint`    | `#f2f2f2` | `#161616` | Reserved hover ground                  |
| `--accent`   | `#1b39ff` | `#7c93ff` | Links, active nav, selection           |

Colour strategy: **Restrained** — neutrals plus a single accent. The accent never fills a
region; it only marks links, the active nav item, and `::selection`.

## Type

One typeface family, `Archivo` (Google Fonts, weights 400–800), for both display and body —
a deliberately disciplined choice for a calm editorial surface. `JetBrains Mono` (400/500)
is used only for genuine data: project years and tech-stack lists. No system-font display
voice; no second sans.

- **Display** (`h1`): `clamp(2.5rem, 6.6vw, 4.75rem)`, weight 700, `line-height` 1.03,
  `letter-spacing` -0.035em, `max-width` 15ch.
- **Section headings** (`h2`): `clamp(1.5rem, 3vw, 2.05rem)`, weight 600, -0.02em; sticky
  in the left rail at `lg`.
- **Project titles** (`h3`): 1.25–1.7rem, weight 600, -0.02em.
- **Body**: 15–16px, `line-height` 1.65, `letter-spacing` -0.006em, measure ≤ 64ch.
- **Metadata / tech**: mono, 11–11.5px, `--muted`.

## Layout

- `.u-container`: `max-width` 72rem, side padding `clamp(1.25rem, 5vw, 4rem)`.
- Hero: single left-aligned column, `min-height` ~ viewport, content vertically centred,
  closed by a hairline. No image.
- Sections (`src/components/Section.jsx`): a top hairline, then a
  `lg:grid-cols-[13rem_minmax(0,1fr)]` grid — heading in a sticky left rail, content in a
  measured right column. Collapses to one column below `lg`.
- Work: a plain list of `<article>` rows separated by hairlines; name + year, tagline,
  description, mono tech line, then inline text links. No cards, no boxes, no shadows.
- Header: fixed, `backdrop-blur`, hairline underline. Desktop = wordmark + inline anchor
  nav + theme toggle in one row. Mobile = wordmark + toggle, with the four anchors on a
  second hairline-bordered row.

## Structure & elevation

Depth is carried entirely by 1px hairline rules. There are no shadows and no filled
containers anywhere in the design. Radii appear only on the favicon and the focus ring.

## Motion

One authored moment: Work project rows fade and rise 12px into place the first time they
enter the viewport (`src/components/Reveal.jsx`, IntersectionObserver, once), staggered in
groups of three. Theme changes cross-fade `background-color` / `color` over 0.3s. Smooth
anchor scrolling. Everything is disabled under `prefers-reduced-motion: reduce`.

## Browser surfaces

Themed from the palette in `src/index.css`: `::selection` (accent ground), custom
scrollbar (hairline thumb with a paper-coloured inset border), `:focus-visible` (2px
accent outline, 3px offset), and editorial link underlines (accent, 35%-opacity rule that
fills in on hover, 4px offset).

## Accessibility

WCAG 2.1 AA baseline. `--muted` clears 4.5:1 on `--paper` in both themes; accent clears
AA on paper. Skip link, semantic landmarks and heading order, keyboard-operable nav and
toggle with visible focus, `prefers-color-scheme` respected by default, reduced motion
honoured.

## Files

```
src/
  index.css              design tokens (@theme inline), base, .u-container / .u-link / .reveal
  data/site.js           single source of truth: profile, nav, projects, skills
  App.jsx                composition + skip link
  hooks/useTheme.js      light/dark with explicit override, localStorage-persisted
  hooks/useScrollSpy.js  active-section tracking for the nav
  components/
    Header, Hero, Work, About, Skills, Contact, Footer, Section, Reveal, ThemeToggle
```

The direction contract for this build is the HTML comment at the top of `<body>` in
`index.html`.
