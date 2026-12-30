# Design

Direction: a machine you can open. Product truth lives in `PRODUCT.md`.

- **Character**: direct, physical, confident. One idea per screen, set big.
- **Idea**: the headline, "I build web apps from the database up", runs the page. The opening climbs a stack of slabs from Data to API to Interface while the ground goes from dark to daylight, and the projects stack over one another the same way.
- **Colour**: full-screen fields, each with its own token set (see Worlds in `src/index.css`). Sky blue opens and closes the site. Sides is blue, AnalyzeAI carbon-copy pink, Snappy mint, Habit Watch raspberry, Mailroom deep teal, ManageAI yellow, FolderPal graphite, LiveBid pale steel. Worlds hold in both themes; the theme toggle changes the plain sections and the JSON and SQL views. No gradients, glows or shadows.
- **Header and footer**: the header copies the colours of the section under it (`src/hooks/useGround.js`), and the footer carries on from the contact scene. Both mark things with ink, not the accent.
- **Type**: Archivo, wide and heavy, for display; Geist for the interface; JetBrains Mono for numbers and code. Sentence case throughout.
- **Opening scene** (`src/components/Hero.jsx`, `src/hooks/useAscent.js`): scroll-driven, transforms only, no animation library. The slabs are three transparent images in `public/stack`, rendered from a small three.js scene: an app window for Interface, a `{ }` hub with requests and responses for API, a database and its table for Data.
- **Panels** (`src/components/Work.jsx`, `src/hooks/useStickyTop.js`): one project per screen, held while the next slides over it. A panel taller than the window scrolls to its end first.
- **Trace**: the numbered path of hops under each project, from `flow` in `src/data/site.js`.
- **Demos** (`src/components/demos`): each is a working miniature of one real mechanism: Sides syncs a team board and hides it from uninvited viewers, AnalyzeAI adds a bill up twice and stops when the totals differ, Snappy straightens a form and fills it from saved details, matching labels and date formats, Habit Watch warns when a hand you drag stays in one of the app's own zones, Mailroom merges three inboxes and shows which address a reply goes out from, ManageAI ranks memories by cosine similarity, FolderPal checks a filename and proposes a fix. LiveBid uses the layer drawing, where you can follow a bid. They run in the browser with sample data, and any simplification is stated on the page. All work by touch and keyboard.
- **Captures**: if a panel shows a screenshot, it is of the real product, never a mockup. The slabs are the one illustration and never stand in for a product.
- **Layers of the site**: the Page, JSON, SQL switch (header on desktop, footer on small screens) shows the same content in three forms.
- **Motion**: the opening scene and the stacking panels follow the scroll. With `prefers-reduced-motion` the opening is laid out flat with nothing driven.
- **Spacing**: 4px grid, 1680px container.
