import { projects } from "../data/site";
import Section from "./Section";

function ProjectRow({ project }) {
  const nameSize = project.featured
    ? "text-xl sm:text-[1.7rem]"
    : "text-lg sm:text-xl";

  return (
    <article className="max-w-[64ch] border-t border-hairline py-9 first:border-t-0 first:pt-0 sm:py-11">
      <div className="flex flex-wrap items-baseline gap-x-3">
        <h3 className={`font-display font-semibold tracking-[-0.02em] text-ink ${nameSize}`}>
          {project.name}
        </h3>
        <span className="font-mono text-[11px] text-muted">{project.year}</span>
      </div>

      <p className="mt-1.5 text-[15px] text-ink">{project.tagline}</p>

      <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{project.description}</p>

      <p className="mt-4 font-mono text-[11.5px] leading-relaxed text-muted">
        {project.tech.join("  ·  ")}
      </p>

      <div className="mt-4 flex gap-6">
        {project.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noreferrer noopener"
            className="u-link text-[13px]"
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
    <Section id="work" title="Work">
      <div>
        {projects.map((project) => (
          <ProjectRow key={project.name} project={project} />
        ))}
      </div>
    </Section>
  );
}
