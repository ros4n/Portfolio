import { useEffect, useRef } from "react";

const AREA = 16000; // one flake per this many square pixels
const MOST = 110;

const flake = (w, h, y = Math.random() * h) => {
  const depth = Math.random();
  return {
    x: Math.random() * w,
    y,
    r: 1.2 + depth * 2.6,
    fall: 22 + depth * 46,
    sway: 8 + Math.random() * 16,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.45 + depth * 0.5,
  };
};

/** Falling snow over its parent. Draws only while that is on screen. */
export default function Snow() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const pen = canvas.getContext("2d");
    let w = 0, h = 0, flakes = [], frame = 0, last = 0, seen = false;

    const size = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const width = canvas.clientWidth, height = canvas.clientHeight;
      if (width === w && height === h) return;
      // Keep the flakes that are already falling when only the height moves,
      // as it does when a phone hides its address bar.
      const fresh = width !== w;
      w = width;
      h = height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      pen.setTransform(dpr, 0, 0, dpr, 0, 0);
      pen.fillStyle = "#fff";
      if (fresh) flakes = Array.from({ length: Math.min(MOST, Math.round((w * h) / AREA)) }, () => flake(w, h));
    };

    const tick = (now) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      pen.clearRect(0, 0, w, h);
      flakes.forEach((f, i) => {
        f.y += f.fall * dt;
        f.phase += dt * 0.8;
        if (f.y > h + f.r) flakes[i] = f = flake(w, h, -4);
        pen.globalAlpha = f.alpha;
        pen.beginPath();
        pen.arc(f.x + Math.sin(f.phase) * f.sway, f.y, f.r, 0, Math.PI * 2);
        pen.fill();
      });
      frame = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(size);
    resize.observe(canvas);
    const sight = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === seen) return;
      seen = entry.isIntersecting;
      cancelAnimationFrame(frame);
      last = 0;
      if (seen) frame = requestAnimationFrame(tick);
    });
    sight.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      sight.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="snow" aria-hidden="true" />;
}
