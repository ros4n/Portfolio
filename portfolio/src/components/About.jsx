import { about } from "../data/site";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <h2 className="font-serif text-[clamp(2.25rem,4.5vw,3.5rem)] font-normal leading-[1.1] tracking-[-0.02em]">
          About
        </h2>
        <div className="max-w-[60ch] space-y-5 text-[17px] leading-[28px] text-soft">
          {about.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
