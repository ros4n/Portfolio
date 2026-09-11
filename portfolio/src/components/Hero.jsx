import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "../lib/gsap";
import { profile } from "../data/site";
import { useReducedMotion } from "../lib/useReducedMotion";
import { useMagnetic } from "../hooks/useMagnetic";

function Squiggle() {
  return (
    <svg
      viewBox="0 0 140 20"
      className="h-4 w-24 text-accent sm:h-5 sm:w-32"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 14c10-14 20-14 30 0s20 14 30 0 20-14 30 0 20 14 30 0"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const primaryRef = useMagnetic(0.3, 16);
  const secondaryRef = useMagnetic(0.3, 16);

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
        y: 20,
        duration: 0.9,
        ease: "back.out(1.6)",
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
      className="u-container flex min-h-[90svh] flex-col justify-center py-24 lg:min-h-svh"
    >
      <div className="hero-inner">
        <p className="hero-fade mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          {profile.name} &middot; {profile.role}
        </p>
        <h1 className="max-w-[18ch] font-display text-[clamp(3rem,8.5vw,6.5rem)] font-bold leading-[0.98] tracking-[-0.03em] text-ink">
          {words.map((word, i) => (
            <span key={i}>
              <span className="hero-word inline-block overflow-hidden align-bottom">
                <span className="inline-block">{word}</span>
              </span>
              {i < words.length - 1 ? " " : null}
            </span>
          ))}
        </h1>

        <div className="hero-fade mt-6">
          <Squiggle />
        </div>

        <p className="hero-fade mt-6 max-w-[58ch] text-[16px] leading-relaxed text-muted sm:text-lg">
          {profile.supporting}
        </p>

        <div className="hero-fade mt-10 flex flex-wrap items-center gap-4">
          <a ref={primaryRef} href="#work" className="btn-pill" data-cursor>
            View work
          </a>
          <a
            ref={secondaryRef}
            href={`mailto:${profile.email}`}
            className="btn-pill btn-pill--ghost"
            data-cursor
          >
            Email me
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1 text-[14px] text-muted transition-colors hover:text-ink"
            data-cursor
          >
            GitHub
            <ArrowUpRight size={15} strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </section>
  );
}
