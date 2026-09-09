import { projects } from "../data/site";
import Section from "./Section";
import Reveal from "./Reveal";

function ProjectRow({ project, n }) {
  return (
    <article className="group/row border-t border-line py-8 transition-opacity duration-300 first:border-t-0 first:pt-0 sm:py-10 lg:hover:!opacity-100 lg:group-hover/list:opacity-40">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-mono text-[11px] text-muted">{n}</span>
        <h3
          className={`font-display font-bold tracking-[-0.025em] text-ink ${
            project.featured ? "text-2xl sm:text-[1.9rem]" : "text-xl sm:text-2xl"
          }`}
        >
          {project.name}
        </h3>
        <span className="font-mono text-[11px] text-muted">{project.year}</span>
        {project.featured && (
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
            Featured
          </span>
        )}
      </div>

      <p className="mt-2 text-[15px] text-ink">{project.tagline}</p>
      <p className="mt-3 max-w-[62ch] text-[14.5px] leading-relaxed text-muted">
        {project.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px] text-muted">
        {project.tech.map((item) => (
          <span key={item} className="rounded-full border border-line px-2.5 py-1">
            {item}
          </span>
        ))}
      </div>

      <div className="mt-5 flex gap-6">
        {project.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noreferrer noopener"
            className="u-link text-[13px]"
            data-cursor
          >
            {link.label}
          </a>
        ))}
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <Section id="work" index="01" title="Work">
      <Reveal stagger={0.08} className="group/list">
        {projects.map((project, i) => (
          <ProjectRow
            key={project.name}
            project={project}
            n={String(i + 1).padStart(2, "0")}
          />
        ))}
      </Reveal>
    </Section>
  );
}
