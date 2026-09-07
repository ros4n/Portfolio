import { profile } from "../data/site";

export default function Hero() {
  return (
    <section
      id="top"
      className="u-container flex min-h-[calc(100svh-7rem)] flex-col justify-center pt-28 pb-16 sm:min-h-[calc(100svh-4rem)] sm:pt-28 sm:pb-20"
    >
      <h1 className="max-w-[15ch] font-display text-[clamp(2.5rem,6.6vw,4.75rem)] font-bold leading-[1.03] tracking-[-0.035em] text-ink">
        {profile.statement}
      </h1>

      <p className="mt-8 max-w-[60ch] text-[15px] leading-relaxed text-muted sm:text-base">
        {profile.supporting}
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-[15px] sm:mt-12">
        <a href="#work" className="u-link">
          View work
        </a>
        <a href={`mailto:${profile.email}`} className="u-link">
          Email me
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer noopener" className="u-link">
          GitHub
        </a>
      </div>
    </section>
  );
}
