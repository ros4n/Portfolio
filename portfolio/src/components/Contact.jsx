import { ArrowUpRight } from "lucide-react";
import { profile } from "../data/site";
import Section from "./Section";
import Reveal from "./Reveal";
import { useMagnetic } from "../hooks/useMagnetic";

export default function Contact() {
  const githubLabel = profile.github.replace(/^https?:\/\//, "");
  const emailRef = useMagnetic(0.25, 20);

  return (
    <Section id="contact" index="04" title="Let's talk" tint="accent">
      <Reveal stagger={0.12}>
        <p className="max-w-[52ch] text-[15px] leading-relaxed text-accent-contrast/85 sm:text-lg">
          I&rsquo;m open to internships and junior full-stack roles, and happy to talk about
          any of the projects above. The fastest way to reach me is email.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            ref={emailRef}
            href={`mailto:${profile.email}`}
            data-cursor
            className="inline-flex items-center gap-2 rounded-full bg-accent-contrast px-7 py-4 font-display text-xl font-bold tracking-[-0.01em] text-accent transition-transform sm:text-2xl"
          >
            {profile.email}
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            data-cursor
            className="inline-flex items-center gap-1 rounded-full border border-accent-contrast/30 px-5 py-3 text-[14px] text-accent-contrast transition-colors hover:border-accent-contrast"
          >
            {githubLabel}
            <ArrowUpRight size={14} strokeWidth={2} />
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
