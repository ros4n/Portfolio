import { about } from "../data/site";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="max-w-[64ch] space-y-5 text-[15px] leading-relaxed text-muted sm:text-base">
        {about.map((paragraph, i) => (
          <p key={i} className={i === about.length - 1 ? "text-ink" : undefined}>
            {paragraph}
          </p>
        ))}
      </div>
    </Section>
  );
}
