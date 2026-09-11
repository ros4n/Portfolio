/**
 * One looping strip of keywords (the only marquee on the page). The visual
 * track is aria-hidden and duplicated for a seamless loop; a visually hidden
 * static list carries the same content for screen readers. Frozen under
 * reduced motion via the .marquee__track CSS rule in index.css.
 */
export default function Marquee({ items }) {
  const loop = [...items, ...items];

  return (
    <div className="border-y border-line bg-canvas py-5">
      <div className="marquee">
        <div className="marquee__track" aria-hidden="true">
          {loop.map((item, i) => (
            <span
              key={i}
              className="mx-4 flex shrink-0 items-center gap-4 font-display text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl"
            >
              {item}
              <span className="text-accent">&#9679;</span>
            </span>
          ))}
        </div>
      </div>
      <ul className="u-sr-only">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
