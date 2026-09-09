import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../lib/gsap";

const LINES = ["resolving modules", "compiling shaders", "linking scene graph", "ready"];

/**
 * A brief build-log intro: a counter runs to 100 while log lines print, then the
 * panel wipes up to reveal the page. Shows once per session and never under
 * reduced motion (App decides whether to mount it). Skippable with Esc.
 */
export default function Loader({ onDone }) {
  const root = useRef(null);
  const tlRef = useRef(null);
  const finished = useRef(false);
  const [count, setCount] = useState(0);

  useGSAP(
    () => {
      const html = document.documentElement;
      html.style.overflow = "hidden";

      const counter = { v: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          finished.current = true;
          try {
            sessionStorage.setItem("rp_loaded", "1");
          } catch {
            /* storage blocked, fine */
          }
          html.style.overflow = "";
          onDone();
        },
      });
      tlRef.current = tl;

      tl.to(counter, {
        v: 100,
        duration: 1.3,
        ease: "power2.inOut",
        onUpdate: () => setCount(Math.round(counter.v)),
      });
      tl.to(".loader__bar", { scaleX: 1, duration: 1.3, ease: "power2.inOut" }, 0);
      tl.from(
        ".loader__log span",
        { autoAlpha: 0, y: 6, stagger: 0.3, duration: 0.2 },
        0.05
      );
      tl.to(root.current, { yPercent: -100, duration: 0.75, ease: "power3.inOut" }, ">-0.1");

      const onKey = (event) => {
        if (event.key === "Escape" && !finished.current) {
          tl.tweenTo(tl.duration(), { duration: 0.45, ease: "power2.in" });
        }
      };
      window.addEventListener("keydown", onKey);

      return () => {
        window.removeEventListener("keydown", onKey);
        html.style.overflow = "";
      };
    },
    { scope: root }
  );

  const skip = () => {
    const tl = tlRef.current;
    if (tl && !finished.current) tl.tweenTo(tl.duration(), { duration: 0.45, ease: "power2.in" });
  };

  return (
    <div ref={root} className="loader" role="status" aria-live="polite">
      <p className="loader__count">
        {String(count).padStart(2, "0")}
        <span aria-hidden="true">%</span>
      </p>
      <div className="loader__log" aria-hidden="true">
        {LINES.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </div>
      <div className="loader__track">
        <div className="loader__bar" />
      </div>
      <button type="button" className="loader__skip" onClick={skip}>
        Skip intro
      </button>
    </div>
  );
}
