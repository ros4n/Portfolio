import { useLayoutEffect } from "react";

const TOKENS = ["--canvas", "--card", "--raised", "--ink", "--soft", "--muted", "--line", "--accent", "--accent-ink"];
const GROUNDS = ".chapter-layer, .ascent-stage, .panel, .section, .contact, .others";

/**
 * Gives the header the colours of whatever it sits on, so it reads as the top
 * of that scene. The tokens are copied from the section just below it; with
 * none there (the JSON and SQL views) it falls back to the page's own.
 */
export function useGround(ref, layer, theme) {
  useLayoutEffect(() => {
    const nav = ref.current;
    const root = document.documentElement;
    const metas = document.querySelectorAll('meta[name="theme-color"]');
    let frame = 0, last = "";

    const paint = () => {
      frame = 0;
      const ground = document.elementFromPoint(4, nav.offsetHeight + 2)?.closest(GROUNDS) ?? root;
      const style = getComputedStyle(ground);
      const values = TOKENS.map((token) => style.getPropertyValue(token).trim());
      const key = values.join();
      if (key === last) return;
      last = key;
      TOKENS.forEach((token, i) => nav.style.setProperty(token, values[i]));
      // The opening fades between chapters, so the header keeps pace with it.
      nav.style.setProperty("--fade", ground.closest(".ascent-stage") ? "600ms" : "200ms");
      metas.forEach((meta) => { meta.content = values[0]; });
    };
    const queue = () => { frame ||= requestAnimationFrame(paint); };

    paint();
    // Chapters and the theme can change after the scroll has settled.
    const watch = new MutationObserver(queue);
    watch.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    const stage = document.querySelector(".ascent-stage");
    if (stage) watch.observe(stage, { attributes: true, attributeFilter: ["data-chapter"] });
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [ref, layer, theme]);
}
