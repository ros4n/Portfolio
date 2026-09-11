import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "../lib/gsap";
import { projects } from "../data/site";
import { useReducedMotion } from "../lib/useReducedMotion";
import Section from "./Section";
import Reveal from "./Reveal";

function TechPills({ tech }) {
  return (
    <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px] text-muted">
      {tech.map((item) => (
        <span key={item} className="rounded-full border border-line px-2.5 py-1">
          {item}
        </span>
      ))}
    </div>
  );
}

function ProjectLinks({ links }) {
  return (
    <div className="mt-5 flex gap-5">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noreferrer noopener"
          data-cursor
          className="inline-flex items-center gap-1 text-[13px] font-medium text-ink transition-colors hover:text-accent"
        >
          {link.label}
          <ArrowUpRight size={13} strokeWidth={2} />
        </a>
      ))}
    </div>
  );
}

function FeaturedCard({ project, n }) {
  return (
    <article className="featured-card u-card flex min-h-[420px] flex-col justify-between p-8 sm:p-10">
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-[12px] text-muted">{n}</span>
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
          Featured &middot; {project.year}
        </span>
      </div>
      <div>
        <h3 className="font-display text-3xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">
          {project.name}
        </h3>
        <p className="mt-2 text-lg text-ink">{project.tagline}</p>
        <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-muted">
          {project.description}
        </p>
        <TechPills tech={project.tech} />
        <ProjectLinks links={project.links} />
      </div>
    </article>
  );
}

function FeaturedStack({ items }) {
  const stackRef = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      const cards = gsap.utils.toArray(".featured-card", stackRef.current);
      if (cards.length < 2) return;

      gsap.set(cards, { autoAlpha: 0, y: 40 });
      ScrollTrigger.create({
        trigger: stackRef.current,
        start: "top 80%",
        once: true,
        onEnter: () =>
          gsap.to(cards, {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
          }),
      });

      cards.forEach((card, i) => {
        const next = cards[i + 1];
        ScrollTrigger.create({
          trigger: card,
          start: "top top+=88",
          end: next ? () => `+=${next.offsetHeight}` : "+=45%",
          pin: true,
          pinSpacing: !next,
          scrub: true,
          onUpdate: (self) => {
            if (!next) return;
            gsap.set(card, {
              scale: gsap.utils.interpolate(1, 0.92, self.progress),
              autoAlpha: gsap.utils.interpolate(1, 0.55, self.progress),
            });
          },
        });
      });

      ScrollTrigger.refresh();
    },
    { scope: stackRef, dependencies: [reduced] }
  );

  return (
    <div ref={stackRef} className="relative">
      {items.map((project, i) => (
        <FeaturedCard key={project.name} project={project} n={String(i + 1).padStart(2, "0")} />
      ))}
    </div>
  );
}

function ProjectCard({ project, n }) {
  return (
    <article className="u-card p-7">
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-[11px] text-muted">{n}</span>
        <span className="font-mono text-[11px] text-muted">{project.year}</span>
      </div>
      <h3 className="mt-3 font-display text-xl font-bold tracking-[-0.02em] text-ink">
        {project.name}
      </h3>
      <p className="mt-2 text-[14px] text-ink">{project.tagline}</p>
      <p className="mt-2 max-w-[60ch] text-[13.5px] leading-relaxed text-muted">
        {project.description}
      </p>
      <TechPills tech={project.tech} />
      <ProjectLinks links={project.links} />
    </article>
  );
}

export default function Work() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <Section id="work" index="01" title="Work">
      <FeaturedStack items={featured} />
      <Reveal stagger={0.08} className="mt-8 grid gap-5 sm:grid-cols-2">
        {rest.map((project, i) => (
          <ProjectCard
            key={project.name}
            project={project}
            n={String(featured.length + i + 1).padStart(2, "0")}
          />
        ))}
      </Reveal>
    </Section>
  );
}
