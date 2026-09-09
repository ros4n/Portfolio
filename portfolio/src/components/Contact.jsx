import { profile } from "../data/site";
import Section from "./Section";
import Reveal from "./Reveal";

export default function Contact() {
  const githubLabel = profile.github.replace(/^https?:\/\//, "");

  return (
    <Section id="contact" index="04" title="Contact">
      <Reveal stagger={0.12}>
        <p className="max-w-[50ch] text-[15px] leading-relaxed text-muted sm:text-base">
          I&rsquo;m open to internships and junior full-stack roles, and happy to talk about
          any of the projects above. The fastest way to reach me is email.
        </p>

        <div className="mt-8 space-y-3">
          <a
            href={`mailto:${profile.email}`}
            data-cursor
            className="inline-block break-words font-display text-[clamp(1.4rem,4vw,2.4rem)] font-bold tracking-[-0.03em] text-ink underline decoration-line decoration-1 underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent"
          >
            {profile.email}
          </a>
          <p className="text-[14px] text-muted">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              className="u-link"
              data-cursor
            >
              {githubLabel}
            </a>
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
