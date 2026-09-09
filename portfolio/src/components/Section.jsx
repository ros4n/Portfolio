import Reveal from "./Reveal";

/**
 * Section shell: a hairline divider, a mono index plus a sticky heading in the
 * left rail on wide screens, content in the column on the right.
 */
export default function Section({ id, index, title, children }) {
  return (
    <section
      id={id}
      className="scroll-mt-32 border-t border-line py-20 sm:py-28 lg:py-32"
    >
      <div className="grid gap-x-14 gap-y-9 lg:grid-cols-[9rem_minmax(0,1fr)]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <span className="font-mono text-[11px] tracking-[0.1em] text-muted">{index}</span>
            <h2 className="mt-2 font-display text-[clamp(1.6rem,3.2vw,2.3rem)] font-bold tracking-[-0.03em] text-ink">
              {title}
            </h2>
          </Reveal>
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}
