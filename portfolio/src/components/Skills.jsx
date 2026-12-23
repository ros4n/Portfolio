import { skills } from "../data/site";

export default function Skills() {
  return (
    <section id="skills" className="section border-t border-line">
      <div className="wrap">
        <h2 className="sr-only">Skills</h2>
        <dl className="m-0 grid gap-10 lg:gap-12">
          {skills.map((g) => (
            <div key={g.group} className="grid gap-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,4fr)] lg:gap-10">
              <dt className="text-[17px] leading-[27px] text-muted lg:pt-3">{g.group}</dt>
              <dd className="skill-line">{g.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
