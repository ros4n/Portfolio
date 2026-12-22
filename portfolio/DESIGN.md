# Design

Direction: an engineer's notebook at night. Product truth lives in `PRODUCT.md`.

- **Character**: exact, workmanlike, a little warm.
- **Palette**: one ink-tinted neutral ramp (dark default, light via toggle or OS), three text roles (`ink`, `soft`, `muted`), one ember accent used for selection, hover on the primary button, the chosen layer in the hero drawing and the last hop of each trace. No gradients, glows or shadows.
- **Type**: Instrument Serif for large headlines only, Geist for the interface, JetBrains Mono for trace numbers and the footer. Weights 400 and 500. Sentence case throughout.
- **Signature**: the numbered trace, a path of hops joined by a hairline, under each featured project, flat on desktop and upright on phones. Steps come from `flow` in `src/data/site.js` and restate the project descriptions.
- **Moments**: the hero drawing (`src/figures/layers.js`, on the MIT-licensed Hairline kernel in `src/vendor`), the bid that travels through it ("Follow a bid"), and the project demos below. Everything else is quiet.
- **Demos** (`src/components/demos`): each is a working miniature of one real mechanism: Sides syncs a team board and hides it from uninvited viewers, ManageAI ranks memories by cosine similarity, FolderPal checks a filename and proposes a fix. They run in the browser with sample data, and any simplification is stated on the page. All work by touch and keyboard.
- **Captures**: only screenshots of the real product, never mockups. Used where the idea does not fit in a demo (Snappy).
- **Layers of the site**: the switch docked at the bottom shows the same content as a page, as JSON or as SQL tables. Going deeper slides the page up. This is the headline made literal, so it stays the largest idea on the site.
- **Motion**: one short fade and rise on the hero at load. The hero drawing moves only in answer to the pointer, touch or keyboard. Hover is a colour change, press is a 0.98 scale. Everything respects `prefers-reduced-motion`.
- **Spacing**: 4px grid, 1200px container, sections separated by hairlines.
- **Removed**: WebGL backdrop, intro loader, custom cursor, marquee, film grain, scroll bar, smooth-scroll and scroll-trigger libraries.
