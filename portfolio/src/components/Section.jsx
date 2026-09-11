import Reveal from "./Reveal";

const TINTS = {
  canvas: "bg-canvas",
  surface: "bg-surface",
  accent: "bg-accent",
};

/**
 * Full-bleed, color-blocked section shell: a background tint spans the
 * viewport, content is centered inside via .u-container. Replaces the old
 * hairline/sticky-index editorial shell.
 */
export default function Section({ id, index, title, tint = "canvas", children }) {
  const onAccent = tint === "accent";
  return (
    <section id={id} className={`scroll-mt-24 py-20 sm:py-28 ${TINTS[tint]}`}>
      <div className="u-container">
        <Reveal className="mb-10 sm:mb-14">
          <span
            className={`font-mono text-[11px] uppercase tracking-[0.18em] ${
              onAccent ? "text-accent-contrast/70" : "text-muted"
            }`}
          >
            {index}
          </span>
          <h2
            className={`mt-2 font-display text-[clamp(2rem,5vw,3.2rem)] font-bold tracking-[-0.03em] ${
              onAccent ? "text-accent-contrast" : "text-ink"
            }`}
          >
            {title}
          </h2>
        </Reveal>
        <div className={onAccent ? "text-accent-contrast" : undefined}>{children}</div>
      </div>
    </section>
  );
}
