import { about } from "../data/site";
import Section from "./Section";
import Reveal from "./Reveal";

export default function About() {
  const [lead, ...rest] = about;

  return (
    <Section id="about" index="02" title="About" tint="surface">
      <Reveal stagger={0.12} className="space-y-6">
        <p className="max-w-[42ch] font-display text-2xl font-semibold leading-snug tracking-[-0.015em] text-ink sm:text-3xl">
          {lead}
        </p>
        <div className="max-w-[62ch] space-y-5 text-[15px] leading-relaxed text-muted sm:text-base">
          {rest.map((paragraph, i) => (
            <p key={i} className={i === rest.length - 1 ? "text-ink" : undefined}>
              {paragraph}
            </p>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
