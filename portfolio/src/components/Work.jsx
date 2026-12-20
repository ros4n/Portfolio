import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/site";

function Links({ links }) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noreferrer noopener"
          className="link inline-flex items-center gap-1"
        >
          {l.label}
          <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

function Featured({ p, n }) {
  return (
    <article className="grid gap-10 border-t border-line py-12 first:border-t-0 lg:grid-cols-[1fr_380px] lg:gap-16">
      <div>
        <p className="meta">{String(n).padStart(2, "0")} · {p.year}</p>
        <h3 className="mt-3 font-serif text-[clamp(2rem,4vw,3rem)] font-normal leading-[1.1] tracking-[-0.02em]">
          {p.name}
        </h3>
        <p className="mt-2 text-[18px] leading-[28px] text-soft">{p.tagline}</p>
        <p className="mt-6 max-w-[60ch] text-[15px] leading-[24px] text-soft">{p.description}</p>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
          {p.tech.map((t) => (
            <li key={t} className="tag">{t}</li>
          ))}
        </ul>
        <div className="mt-8">
          <Links links={p.links} />
        </div>
      </div>

      <aside aria-label={`How ${p.name} works`} className="self-start rounded-2xl border border-line bg-card p-6">
        <p className="meta mb-5">How it works</p>
        <ol className="trace">
          {p.flow.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </aside>
    </article>
  );
}

function Compact({ p, n }) {
  return (
    <article className="grid gap-4 border-t border-line py-8 md:grid-cols-[64px_220px_1fr] md:gap-8">
      <p className="meta md:pt-1">{String(n).padStart(2, "0")}</p>
      <div>
        <h3 className="text-[18px] font-medium">{p.name}</h3>
        <p className="mt-1 text-[14px] leading-[20px] text-muted">{p.tagline}</p>
      </div>
      <div>
        <p className="max-w-[60ch] text-[15px] leading-[24px] text-soft">{p.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
          {p.tech.map((t) => (
            <li key={t} className="tag">{t}</li>
          ))}
        </ul>
        <div className="mt-5">
          <Links links={p.links} />
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="font-serif text-[clamp(2.25rem,4.5vw,3.5rem)] font-normal leading-[1.1] tracking-[-0.02em]">
            Selected work
          </h2>
          <p className="meta">{projects.length} repositories, all open to inspect</p>
        </div>
        {projects.map((p, i) =>
          p.featured ? <Featured key={p.name} p={p} n={i + 1} /> : <Compact key={p.name} p={p} n={i + 1} />
        )}
      </div>
    </section>
  );
}
