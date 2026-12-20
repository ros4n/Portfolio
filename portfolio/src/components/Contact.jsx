import { ArrowUpRight } from "lucide-react";
import { profile } from "../data/site";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="wrap">
        <h2 className="max-w-[18ch] font-serif text-[clamp(2.5rem,6vw,4.5rem)] font-normal leading-[1.05] tracking-[-0.03em]">
          Open to internships and junior full-stack roles
        </h2>
        <p className="mt-6 max-w-[48ch] text-[18px] leading-[28px] text-soft">
          Happy to talk about any of the projects above. Email is the fastest way to reach me.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="btn btn-primary">
            {profile.email}
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer noopener" className="btn btn-secondary">
            GitHub
            <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
