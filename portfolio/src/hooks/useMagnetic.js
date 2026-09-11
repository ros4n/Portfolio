import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import { useReducedMotion } from "../lib/useReducedMotion";

/**
 * Pulls the ref'd element toward the pointer within a bounded distance and
 * springs it back on leave, via gsap.quickTo (no React state, matches the
 * imperative approach Cursor.jsx already uses for pointer-rate updates).
 * Fine pointers only, fully skipped under reduced motion.
 */
export function useMagnetic(strength = 0.35, max = 18) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return undefined;
    if (!window.matchMedia?.("(pointer: fine)").matches) return undefined;
    const el = ref.current;
    if (!el) return undefined;

    const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });

    const onMove = (event) => {
      const rect = el.getBoundingClientRect();
      xTo(gsap.utils.clamp(-max, max, (event.clientX - (rect.left + rect.width / 2)) * strength));
      yTo(gsap.utils.clamp(-max, max, (event.clientY - (rect.top + rect.height / 2)) * strength));
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      gsap.set(el, { clearProps: "transform" });
    };
  }, [reduced, strength, max]);

  return ref;
}
