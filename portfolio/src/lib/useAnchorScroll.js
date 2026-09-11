import { useEffect } from "react";

// Matches the fixed pill Nav's height (64px) plus its top offset (16px) and
// a little breathing room. Keep this in step with Section's `scroll-mt-*`.
const HEADER_OFFSET = 96;

/**
 * Delegated handler for in-page `#anchor` links (nav, hero CTAs, back-to-top).
 * Uses Lenis when it is available, otherwise a native scroll, and always moves
 * keyboard focus to the target so the jump is not purely visual.
 */
export function useAnchorScroll(lenisRef) {
  useEffect(() => {
    const onClick = (event) => {
      const link = event.target.closest?.('a[href^="#"]');
      if (!link) return;

      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;

      const id = hash === "#top" ? "top" : decodeURIComponent(hash.slice(1));
      const target = document.getElementById(id);
      if (!target) return;

      event.preventDefault();
      const lenis = lenisRef.current;
      const top = id === "top";

      if (lenis) {
        lenis.scrollTo(top ? 0 : target, { offset: top ? 0 : -HEADER_OFFSET });
      } else {
        window.scrollTo({
          top: top ? 0 : target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET,
          behavior: "auto",
        });
      }

      if (!top) {
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
      history.replaceState(null, "", top ? location.pathname + location.search : hash);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [lenisRef]);
}
