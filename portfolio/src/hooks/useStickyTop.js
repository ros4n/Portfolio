import { useEffect } from "react";

/**
 * Lets the next panel slide over this one. A panel taller than the window has
 * to scroll to its end before it holds, so its sticky offset goes negative.
 */
export function useStickyTop(ref, header = 56) {
  useEffect(() => {
    const el = ref.current;
    const set = () => el.style.setProperty("--stick", `${Math.min(header, window.innerHeight - el.offsetHeight)}px`);
    const watch = new ResizeObserver(set);
    watch.observe(el);
    window.addEventListener("resize", set);
    return () => {
      watch.disconnect();
      window.removeEventListener("resize", set);
    };
  }, [ref, header]);
}
