import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/site";
import SidesDemo from "./demos/SidesDemo";
import MemoryDemo from "./demos/MemoryDemo";
import FolderDemo from "./demos/FolderDemo";

const DEMOS = { sides: SidesDemo, memory: MemoryDemo, folder: FolderDemo };

function Links({ p }) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
      {p.links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`${p.name}: ${l.label}`}
          className="link inline-flex min-h-6 items-center gap-1"
        >
          {l.label}
          <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

function Trace({ p }) {
  return (
    <ol className="trace trace-row" aria-label={`How ${p.name} works`} style={{ "--hops": p.flow.length }}>
      {p.flow.map((step) => (
        <li key={step}>{step}</li>
      ))}
    </ol>
  );
}

/** Real captures of the running app. Phone screens stand side by side, cropped by the panel. */
function Shots({ images }) {
  return (
    <div className="shots-phones">
      {images.map((img) => (
        <img key={img.src} src={img.src} alt={img.alt} width={img.width} height={img.height} loading="lazy" decoding="async" />
      ))}
    </div>
  );
}

function Featured({ p }) {
  const Demo = DEMOS[p.demo];
  return (
    <article className="grid gap-10 border-t border-line py-12 lg:grid-cols-[1fr_1.35fr] lg:items-center lg:gap-x-16 lg:py-20">
      <div>
        <h3 className="font-serif text-[clamp(2rem,4vw,3rem)] font-normal leading-[1.1] tracking-[-0.02em]">{p.name}</h3>
        <p className="mt-2 text-[18px] leading-[28px] text-ink">{p.tagline}</p>
        <p className="mt-4 max-w-[56ch] text-[16px] leading-[26px] text-soft">{p.description}</p>
        <p className="mt-4 max-w-[56ch] text-[14px] leading-[22px] text-muted">{p.tech.join(", ")}</p>
        <div className="mt-6">
          <Links p={p} />
        </div>
      </div>

      {/* Something to try where the idea fits on a page; captures of the app where it doesn't. */}
      {Demo ? <Demo /> : <Shots images={p.shots} />}
      <div className="lg:col-span-2">
        <Trace p={p} />
      </div>
    </article>
  );
}

function Compact({ p }) {
  return (
    <article className="grid gap-4 border-t border-line py-8 md:grid-cols-[1fr_1.35fr] md:gap-16">
      <div>
        <h3 className="text-[18px] font-medium leading-[28px]">{p.name}</h3>
        <p className="mt-1 text-[15px] leading-[24px] text-soft">{p.tagline}</p>
      </div>
      <div>
        <p className="max-w-[60ch] text-[15px] leading-[24px] text-soft">{p.description}</p>
        <p className="mt-3 text-[14px] leading-[22px] text-muted">{p.tech.join(", ")}</p>
        <div className="mt-4">
          <Links p={p} />
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <h2 className="mb-10 font-serif text-[clamp(2.25rem,4.5vw,3.5rem)] font-normal leading-[1.1] tracking-[-0.02em]">
          Selected work
        </h2>
        {projects.map((p) => (p.featured ? <Featured key={p.name} p={p} /> : <Compact key={p.name} p={p} />))}
      </div>
    </section>
  );
}
