/**
 * Editorial section shell: a hairline divider, a sticky heading in the left rail
 * on wide screens, content in a measured column on the right.
 */
export default function Section({ id, title, children }) {
  return (
    <section
      id={id}
      className="u-container scroll-mt-28 border-t border-hairline py-20 sm:py-28"
    >
      <div className="grid gap-x-12 gap-y-10 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <h2 className="font-display text-[clamp(1.5rem,3vw,2.05rem)] font-semibold tracking-[-0.02em] text-ink lg:sticky lg:top-24 lg:self-start">
          {title}
        </h2>
        <div>{children}</div>
      </div>
    </section>
  );
}
