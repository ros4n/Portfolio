import { skills } from "../data/site";
import Section from "./Section";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <Section id="skills" index="03" title="Skills">
      <Reveal stagger={0.09} className="grid gap-8 sm:grid-cols-2">
        {skills.map((group) => (
          <div key={group.group}>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              {group.group}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-line px-3.5 py-1.5 text-[13px] text-ink"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </Reveal>
      <p className="mt-12 max-w-[60ch] text-[13px] leading-relaxed text-muted">
        Nothing here is aspirational. Each of these is something I&rsquo;ve used to ship one
        of the projects above.
      </p>
    </Section>
  );
}
