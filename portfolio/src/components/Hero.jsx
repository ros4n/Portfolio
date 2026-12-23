import { profile } from "../data/site";
import LayersFigure from "./LayersFigure";

export default function Hero() {
  return (
    <section
      id="top"
      className="wrap grid items-center gap-12 py-12 lg:min-h-[min(calc(100svh-4rem),820px)] lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-10"
    >
      <div>
        <h1
          className="enter font-serif text-[clamp(3rem,6.8vw,5.5rem)] font-normal leading-[1.02] tracking-[-0.03em] text-ink text-balance"
          style={{ "--i": 0 }}
        >
          {profile.statement}
        </h1>
        <p className="enter mt-6 max-w-[34rem] text-[18px] leading-[28px] text-soft" style={{ "--i": 1 }}>
          {profile.supporting}
        </p>
        <div className="enter mt-8 flex flex-wrap gap-3" style={{ "--i": 2 }}>
          <a href="#work" className="btn btn-primary">
            See the work
          </a>
          <a href={`mailto:${profile.email}`} className="btn btn-secondary">
            Email me
          </a>
        </div>
      </div>

      <div className="enter" style={{ "--i": 3 }}>
        <LayersFigure />
      </div>
    </section>
  );
}
