import { skills } from "../data/site";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <h2 className="font-serif text-[clamp(2.25rem,4.5vw,3.5rem)] font-normal leading-[1.1] tracking-[-0.02em]">
          Skills
        </h2>
        <dl className="m-0">
          {skills.map((g) => (
            <div
              key={g.group}
              className="grid gap-3 border-t border-line py-5 first:border-t-0 first:pt-0 sm:grid-cols-[160px_1fr] sm:gap-8"
            >
              <dt className="text-[16px] font-medium leading-[24px]">{g.group}</dt>
              <dd className="m-0 text-[16px] leading-[24px] text-soft">{g.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
