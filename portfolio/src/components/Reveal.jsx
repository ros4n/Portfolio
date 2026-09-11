import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import { useReducedMotion } from "../lib/useReducedMotion";

/**
 * Fades and lifts content into place the first time it enters the viewport.
 * An IntersectionObserver drives the tween; a passive scroll/resize sweep is the
 * failsafe so a fast jump (anchor link, flick, restored scroll position) can
 * never leave content stuck invisible. Under reduced motion nothing animates,
 * and teardown always clears the hidden state (so a missed reveal degrades to
 * plain content, never `visibility: hidden`).
 */
export default function Reveal({ children, className, y = 30, stagger, selector }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;

    const targets = gsap.utils.toArray(
      selector ? el.querySelectorAll(selector) : stagger ? el.children : el
    );
    if (!targets.length) return;

    gsap.set(targets, { opacity: 0, y });
    let tween;
    let done = false;

    const stop = () => {
      io.disconnect();
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
    const reveal = () => {
      if (done) return;
      done = true;
      stop();
      tween = gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "back.out(1.5)",
        stagger: stagger || 0,
        overwrite: "auto",
      });
    };
    const check = () => {
      if (!ref.current) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) reveal();
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) reveal();
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.03 }
    );
    io.observe(el);
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check, { passive: true });
    const raf = requestAnimationFrame(check);

    return () => {
      cancelAnimationFrame(raf);
      stop();
      tween?.kill();
      gsap.set(targets, { clearProps: "opacity,transform" });
    };
  }, [reduced, y, stagger, selector]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
