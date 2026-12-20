# Design

Direction: an engineer's notebook at night. Product truth lives in `PRODUCT.md`.

- **Character**: exact, workmanlike, a little warm.
- **Palette**: one ink-tinted neutral ramp (dark default, light via toggle or OS), three text roles (`ink`, `soft`, `muted`), one ember accent used for selection, hover on the primary button and the last hop of each trace. No gradients, glows or shadows.
- **Type**: Instrument Serif for large headlines only, Geist for the interface, JetBrains Mono for meta. Weights 400 and 500. Sentence case throughout.
- **Signature**: the numbered trace, a path of hops joined by a hairline, in each featured project's "How it works" card. Steps come from `flow` in `src/data/site.js` and restate the project descriptions.
- **Moments**: the hero stack cross-section and the three traces. Everything else is quiet.
- **Motion**: one short fade and rise on the hero at load. Hover is a colour change, press is a 0.98 scale. Everything respects `prefers-reduced-motion`.
- **Spacing**: 4px grid, 1200px container, sections separated by hairlines.
- **Removed**: WebGL backdrop, intro loader, custom cursor, marquee, film grain, scroll bar, smooth-scroll and scroll-trigger libraries.
