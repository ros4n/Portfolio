import { useEffect, useState } from "react";

// Scroll progress to pose. `x` and `y` place the focused slab in the stage, `gap`
// is the distance between slabs in stack widths, `focus` picks the slab
// (0 interface, 1 API, 2 data).
const WIDE = [
  { at: 0, x: 0.71, y: 0.81, gap: 0.3, focus: 1, scale: 0.86 },
  { at: 0.05, x: 0.71, y: 0.8, gap: 0.32, focus: 1, scale: 0.86 },
  { at: 0.24, x: 0.54, y: 0.6, gap: 0.85, focus: 2, scale: 1 },
  { at: 0.38, x: 0.54, y: 0.6, gap: 0.85, focus: 2, scale: 1.04 },
  { at: 0.5, x: 0.54, y: 0.6, gap: 0.85, focus: 1, scale: 1 },
  { at: 0.62, x: 0.54, y: 0.6, gap: 0.85, focus: 1, scale: 1.04 },
  { at: 0.74, x: 0.59, y: 0.68, gap: 0.85, focus: 0, scale: 1 },
  { at: 0.84, x: 0.59, y: 0.68, gap: 0.85, focus: 0, scale: 1.04 },
  { at: 1, x: 0.54, y: 0.62, gap: 0.085, focus: 1, scale: 0.94 },
];
const NARROW = WIDE.map((k, i) => ({ ...k, x: 0.5, y: i < 2 ? 0.9 : 0.45, gap: k.gap === 0.85 ? 1.35 : k.gap }));
// A phone on its side: text on the left, the slabs kept to the right of it.
const SHORT = WIDE.map((k, i) => ({ ...k, x: i < 2 ? 0.77 : 0.72, y: i < 2 ? 0.86 : 0.62 }));
const CLOSED = 0.085;
// Keep in step with the same queries in index.css.
const BESIDE = "(min-width: 1024px), (min-width: 560px) and (orientation: landscape)";
const LOW = "(max-height: 500px) and (orientation: landscape)";
const STARTS = [0.13, 0.44, 0.68];

const clamp = (v) => Math.min(1, Math.max(0, v));
const ease = (t) => t * t * (3 - 2 * t);

function poseAt(poses, p) {
  const next = Math.max(1, poses.findIndex((k) => k.at >= p));
  const a = poses[next - 1], b = poses[next];
  const t = ease(clamp((p - a.at) / (b.at - a.at)));
  return Object.fromEntries(Object.keys(a).map((key) => [key, a[key] + (b[key] - a[key]) * t]));
}

/**
 * Drives the opening scene: `track` is the tall section, `stack` holds the
 * slabs. Returns the chapter showing (0 opening, 1 data, 2 API, 3 interface).
 * With reduced motion nothing is driven; CSS lays the scene out flat.
 */
export function useAscent(track, stack) {
  const [chapter, setChapter] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const slabs = [...stack.current.children];
    const stage = stack.current.parentElement;
    const intro = stage.querySelector(".ascent-intro");
    const beside = window.matchMedia(BESIDE), low = window.matchMedia(LOW);
    let shown = null, open = 0, last = 0, frame = 0;

    const progress = () => {
      const box = track.current.getBoundingClientRect();
      return clamp(-box.top / (box.height - stage.clientHeight));
    };

    const tick = (now) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      const target = progress();
      shown = shown === null ? target : shown + (target - shown) * (1 - Math.exp(-dt * 12));
      open += (1 - open) * (1 - Math.exp(-dt * 4));
      if (Math.abs(target - shown) < 0.0004) shown = target;
      if (open > 0.998) open = 1;

      const width = stack.current.clientWidth;
      let poses = low.matches ? SHORT : WIDE;
      if (!beside.matches) {
        // Under the opening text, however many lines it takes on this screen.
        const { gap, scale } = NARROW[0];
        const clear = (intro.offsetTop + intro.offsetHeight + 16 + width * scale * (gap + 0.26)) / stage.clientHeight;
        poses = NARROW.map((k, i) => (i < 2 ? { ...k, y: Math.max(k.y, clear) } : k));
      }
      const pose = poseAt(poses, shown);
      const gap = (CLOSED + (pose.gap - CLOSED) * open) * width * pose.scale;
      const x = pose.x * stage.clientWidth, y = pose.y * stage.clientHeight;
      slabs.forEach((slab, i) => {
        slab.style.transform = `translate3d(${x.toFixed(1)}px, ${(y + (i - pose.focus) * gap).toFixed(1)}px, 0) translate(-50%, -50%) scale(${pose.scale.toFixed(4)})`;
      });
      setChapter(STARTS.filter((s) => shown >= s).length);

      if (shown === target && open === 1) { frame = 0; last = 0; }
      else frame = requestAnimationFrame(tick);
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };

    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, [track, stack]);

  return chapter;
}
