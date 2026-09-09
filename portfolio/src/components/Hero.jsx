import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../lib/gsap";
import { profile } from "../data/site";
import { useReducedMotion } from "../lib/useReducedMotion";

export default function Hero() {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      const words = ref.current.querySelectorAll(".hero-word > span");
      gsap.from(words, {
        yPercent: 120,
        duration: 1,
        ease: "power4.out",
        stagger: 0.07,
        delay: 0.15,
      });
      gsap.from(".hero-fade", {
        autoAlpha: 0,
        y: 16,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
        delay: 0.55,
      });
      gsap.to(".hero-inner", {
        autoAlpha: 0.12,
        y: -40,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top -12%",
          end: "bottom 45%",
          scrub: 0.5,
        },
      });
    },
    { scope: ref, dependencies: [reduced] }
  );

  const words = profile.statement.split(" ");

  return (
    <section
      id="top"
      ref={ref}
      className="flex min-h-[90svh] flex-col justify-center py-24 lg:min-h-svh"
    >
      <div className="hero-inner">
        <p className="hero-fade mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted lg:hidden">
          {profile.name}
        </p>
        <h1 className="max-w-[16ch] font-display text-[clamp(2.6rem,7vw,5.25rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-ink">
          {words.map((word, i) => (
            <span key={i}>
              <span className="hero-word inline-block overflow-hidden align-bottom">
                <span className="inline-block">{word}</span>
              </span>
              {i < words.length - 1 ? " " : null}
            </span>
          ))}
        </h1>
        <p className="hero-fade mt-8 max-w-[58ch] text-[15px] leading-relaxed text-muted sm:text-base">
          {profile.supporting}
        </p>
        <div className="hero-fade mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-[15px]">
          <a href="#work" className="u-link" data-cursor>
            View work
          </a>
          <a href={`mailto:${profile.email}`} className="u-link" data-cursor>
            Email me
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            className="u-link"
            data-cursor
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
