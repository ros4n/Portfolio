import { useEffect, useRef } from "react";

const INTERACTIVE = 'a, button, [data-cursor], input, textarea, select, summary';

/**
 * A ring that lerps toward the pointer with a dot that tracks it 1:1, growing
 * over interactive elements. Rendered only for fine pointers with motion
 * allowed; otherwise the native cursor is left completely alone.
 */
export default function Cursor({ reduced }) {
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia?.("(pointer: fine)").matches) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const pos = { x: innerWidth / 2, y: innerHeight / 2 };
    const ringPos = { ...pos };
    let raf = 0;
    let visible = false;

    const setHidden = (hidden) => {
      ring.dataset.hidden = String(hidden);
      dot.dataset.hidden = String(hidden);
    };
    setHidden(true);

    const onMove = (event) => {
      pos.x = event.clientX;
      pos.y = event.clientY;
      dot.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
      if (!visible) {
        visible = true;
        setHidden(false);
      }
    };
    const onOver = (event) => {
      ring.dataset.active = String(!!event.target.closest?.(INTERACTIVE));
    };
    const onLeave = () => {
      visible = false;
      setHidden(true);
    };

    const tick = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.16;
      ringPos.y += (pos.y - ringPos.y) * 0.16;
      ring.style.transform = `translate(${ringPos.x}px, ${ringPos.y}px)`;
      raf = requestAnimationFrame(tick);
    };

    document.documentElement.classList.add("has-cursor");
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
