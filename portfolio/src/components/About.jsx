import { about } from "../data/site";
import Section from "./Section";
import Reveal from "./Reveal";

export default function About() {
  return (
    <Section id="about" index="02" title="About">
      <Reveal
        stagger={0.12}
        className="max-w-[62ch] space-y-5 text-[15px] leading-relaxed text-muted sm:text-base"
      >
        {about.map((paragraph, i) => (
          <p key={i} className={i === about.length - 1 ? "text-ink" : undefined}>
            {paragraph}
          </p>
        ))}
      </Reveal>
    </Section>
  );
}
