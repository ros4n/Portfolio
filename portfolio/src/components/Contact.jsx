import { profile } from "../data/site";
import Section from "./Section";

export default function Contact() {
  const githubLabel = profile.github.replace(/^https?:\/\//, "");

  return (
    <Section id="contact" title="Contact">
      <p className="max-w-[52ch] text-[15px] leading-relaxed text-muted sm:text-base">
        I&rsquo;m open to internships and junior full-stack roles, and happy to talk about
        any of the projects above. The fastest way to reach me is email.
      </p>

      <div className="mt-8 space-y-3">
        <a
          href={`mailto:${profile.email}`}
          className="inline-block break-words font-display text-[clamp(1.35rem,3.6vw,2.05rem)] font-semibold tracking-[-0.02em] text-ink underline decoration-hairline decoration-1 underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent"
        >
          {profile.email}
        </a>
        <p className="text-[14px] text-muted">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            className="u-link"
          >
            {githubLabel}
          </a>
        </p>
      </div>
    </Section>
  );
}
