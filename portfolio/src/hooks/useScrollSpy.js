import { useEffect, useState } from "react";

/**
 * Returns the id of the section currently nearest the top of the viewport.
 * Used to mark the active anchor in the header nav.
 * Pass `enabled` false while the sections are not on the page.
 */
export function useScrollSpy(ids, enabled = true, offset = 140) {
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    if (!enabled) return;
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (sections.length === 0) return;

    const onScroll = () => {
      const y = window.scrollY + offset;
      // Nothing active until the first tracked section is reached.
      let current = y < sections[0].offsetTop ? null : sections[0].id;
      for (const section of sections) {
        if (section.offsetTop <= y) current = section.id;
      }
      // Snap to the last section once scrolled to the bottom.
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
        current = sections[sections.length - 1].id;
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ids, enabled, offset]);

  return enabled ? activeId : null;
}
