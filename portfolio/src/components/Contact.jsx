import { ArrowUpRight, Download } from "lucide-react";
import { profile } from "../data/site";
import Stack from "./Stack";

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <h2 className="ascent-headline">Get in touch</h2>
        <div className="contact-row">
          <p className="max-w-[36ch] text-[20px] leading-[30px] text-soft">
            Happy to talk about any of the projects above. Email is the fastest way to reach me.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              {profile.email}
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer noopener" className="btn btn-secondary">
              GitHub
              <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" />
            </a>
            <a href={profile.cv} download className="btn btn-secondary">
              Download CV
              <Download size={18} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <Stack className="contact-stack" />
    </section>
  );
}
