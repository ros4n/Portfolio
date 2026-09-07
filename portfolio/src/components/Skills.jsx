import { skills } from "../data/site";
import Section from "./Section";

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="grid gap-x-12 gap-y-12 sm:grid-cols-2">
        {skills.map((group) => (
          <div key={group.group} className="border-t border-hairline pt-4">
            <dt className="text-sm font-semibold tracking-[-0.01em] text-ink">
              {group.group}
            </dt>
            <dd className="mt-2 text-[14.5px] leading-relaxed text-muted">
              {group.items.join(", ")}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-10 max-w-[60ch] text-[13.5px] leading-relaxed text-muted">
        Nothing here is aspirational — each of these is something I&rsquo;ve used to ship one
        of the projects above.
      </p>
    </Section>
  );
}
