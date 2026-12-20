import { skills } from "../data/site";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <h2 className="font-serif text-[clamp(2.25rem,4.5vw,3.5rem)] font-normal leading-[1.1] tracking-[-0.02em]">
            Skills
          </h2>
          <p className="mt-4 max-w-[28ch] text-[15px] leading-[24px] text-muted">
            Grouped, not rated. Each item is used in a project above.
          </p>
        </div>
        <dl className="m-0">
          {skills.map((g) => (
            <div
              key={g.group}
              className="grid gap-3 border-t border-line py-6 first:border-t-0 first:pt-0 sm:grid-cols-[160px_1fr] sm:gap-8"
            >
              <dt className="text-[15px] font-medium">{g.group}</dt>
              <dd className="m-0 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <span key={item} className="tag">{item}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
