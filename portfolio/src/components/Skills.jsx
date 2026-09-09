import { skills } from "../data/site";
import Section from "./Section";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <Section id="skills" index="03" title="Skills">
      <Reveal stagger={0.09} selector="dl > div">
        <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {skills.map((group) => (
            <div key={group.group} className="border-t border-line pt-4">
              <dt className="text-sm font-semibold tracking-[-0.01em] text-ink">
                {group.group}
              </dt>
              <dd className="mt-2 text-[14px] leading-relaxed text-muted">
                {group.items.join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
      <p className="mt-10 max-w-[60ch] text-[13px] leading-relaxed text-muted">
        Nothing here is aspirational. Each of these is something I&rsquo;ve used to ship one
        of the projects above.
      </p>
    </Section>
  );
}
