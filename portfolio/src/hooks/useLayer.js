import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

export const LAYERS = ["interface", "api", "data"];

const read = () => {
  const value = new URLSearchParams(window.location.search).get("layer");
  return LAYERS.includes(value) ? value : "interface";
};

/**
 * Which layer of the site is showing. Kept in the address (?layer=data), so a
 * layer can be linked to and the back button works. Going deeper slides the
 * page up, coming back slides it down.
 */
export function useLayer() {
  const [layer, setLayer] = useState(read);
  const current = useRef(layer);
  const place = useRef(0);

  const show = useCallback((next, after) => {
    const from = current.current;
    if (next === from) return after?.();
    if (from === "interface") place.current = window.scrollY;
    const update = () => {
      current.current = next;
      flushSync(() => setLayer(next));
      window.scrollTo({ top: next === "interface" ? place.current : 0, behavior: "instant" });
      after?.();
    };
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !document.startViewTransition) return update();
    document.documentElement.dataset.travel = LAYERS.indexOf(next) > LAYERS.indexOf(from) ? "down" : "up";
    document.startViewTransition(update);
  }, []);

  const go = useCallback((next, after) => {
    if (next !== current.current) {
      const url = new URL(window.location.href);
      if (next === "interface") url.searchParams.delete("layer");
      else url.searchParams.set("layer", next);
      url.hash = "";
      window.history.pushState(null, "", url);
    }
    show(next, after);
  }, [show]);

  useEffect(() => {
    const onPop = () => show(read());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [show]);

  return { layer, go };
}
