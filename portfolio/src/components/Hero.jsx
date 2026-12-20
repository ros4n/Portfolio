import { profile, layers } from "../data/site";

export default function Hero() {
  return (
    <section id="top" className="wrap grid items-center gap-12 py-16 lg:min-h-[min(calc(100svh-4rem),760px)] lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-24">
      <div>
        <p className="meta enter" style={{ "--i": 0 }}>
          {profile.name} · {profile.role}
        </p>
        <h1
          className="enter mt-6 font-serif text-[clamp(2.75rem,6.6vw,5rem)] font-normal leading-[1.04] tracking-[-0.03em] text-ink"
          style={{ "--i": 1 }}
        >
          I build full-stack web apps, <span className="text-soft">end to end.</span>
        </h1>
        <p className="enter mt-6 max-w-[36rem] text-[18px] leading-[28px] text-soft" style={{ "--i": 2 }}>
          {profile.supporting}
        </p>
        <div className="enter mt-10 flex flex-wrap gap-3" style={{ "--i": 3 }}>
          <a href="#work" className="btn btn-primary">
            See the work
          </a>
          <a href={`mailto:${profile.email}`} className="btn btn-secondary">
            Email me
          </a>
        </div>
      </div>

      {/* The stack cross-section: what is under every project, layer by layer. */}
      <figure className="enter m-0" style={{ "--i": 4 }}>
        <div className="rounded-2xl border border-line bg-card p-2">
          {layers.map((layer, i) => (
            <div
              key={layer.name}
              className={`rounded-xl p-5 ${i === 0 ? "bg-raised" : ""}`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-[15px] font-medium text-ink">{layer.name}</h2>
                <span className="meta">layer {i + 1} of {layers.length}</span>
              </div>
              <p className="mt-2 text-[14px] leading-[20px] text-soft">{layer.stack}</p>
              <p className="meta mt-3">Used in {layer.used}</p>
            </div>
          ))}
        </div>
        <figcaption className="meta mt-4">
          Everything in the work below sits on these three layers.
        </figcaption>
      </figure>
    </section>
  );
}
