import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/site";
import { useStickyTop } from "../hooks/useStickyTop";
import LayersFigure from "./LayersFigure";
import SidesDemo from "./demos/SidesDemo";
import MemoryDemo from "./demos/MemoryDemo";
import FolderDemo from "./demos/FolderDemo";

const DEMOS = { sides: SidesDemo, memory: MemoryDemo, folder: FolderDemo, layers: LayersFigure };
const featured = projects.filter((p) => p.featured);
const others = projects.filter((p) => !p.featured);

function Links({ p }) {
  return (
    <div className="flex flex-wrap gap-3">
      {p.links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`${p.name}: ${l.label}`}
          className={`btn ${l.label === "Live" ? "btn-primary" : "btn-outline"}`}
        >
          {l.label}
          <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

/** Real captures of the running app. */
function Shots({ images }) {
  return (
    <div className="shots-phones">
      {images.map((img) => (
        <img key={img.src} src={img.src} alt={img.alt} width={img.width} height={img.height} loading="lazy" decoding="async" />
      ))}
    </div>
  );
}

/** One project, one screen, in its own colour. The next panel slides over it. */
function Panel({ p }) {
  const ref = useRef(null);
  useStickyTop(ref);
  const Demo = DEMOS[p.demo];
  return (
    <article ref={ref} className="panel" data-world={p.name.toLowerCase()}>
      <div className="wrap panel-grid">
        <div className="panel-copy">
          <h3 className="panel-name">{p.name}</h3>
          <p className="panel-tagline">{p.tagline}</p>
          <p className="mt-5 max-w-[52ch] text-[17px] leading-[27px] text-soft">{p.description}</p>
          <p className="mt-4 max-w-[52ch] text-[15px] leading-[23px] text-muted">{p.tech.join(", ")}</p>
          <div className="mt-7">
            <Links p={p} />
          </div>
        </div>
        <div className="panel-show">{Demo ? <Demo /> : <Shots images={p.shots} />}</div>
        <ol className="trace" aria-label={`How ${p.name} works`} style={{ "--hops": p.flow.length }}>
          {p.flow.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" aria-label="Selected work">
      <h2 className="sr-only">Selected work</h2>
      {featured.map((p) => (
        <Panel key={p.name} p={p} />
      ))}
      <div className="others">
        <div className="wrap grid gap-14 md:grid-cols-2 md:gap-20">
          {others.map((p) => (
            <article key={p.name}>
              <h3 className="heading">{p.name}</h3>
              <p className="mt-3 text-[20px] leading-[28px]">{p.tagline}</p>
              <p className="mt-4 max-w-[56ch] text-[17px] leading-[27px] text-soft">{p.description}</p>
              <p className="mb-6 mt-4 text-[15px] leading-[23px] text-muted">{p.tech.join(", ")}</p>
              <Links p={p} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
