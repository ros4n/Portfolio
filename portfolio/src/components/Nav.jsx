import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../lib/gsap";
import { nav, profile } from "../data/site";
import { useScrollSpy } from "../hooks/useScrollSpy";
import { useReducedMotion } from "../lib/useReducedMotion";
import ThemeToggle from "./ThemeToggle";

const IDS = nav.map((item) => item.id);

/**
 * One fixed pill nav at every breakpoint: wordmark, links, theme toggle, all
 * in a single row (<=80px tall). Below the width where the links stop
 * fitting one row, they collapse behind a menu button into a short panel.
 */
export default function Nav({ theme, onToggleTheme }) {
  const active = useScrollSpy(IDS);
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const panel = panelRef.current;
      if (!panel) return;
      if (reduced) {
        gsap.set(panel, { height: open ? "auto" : 0, autoAlpha: open ? 1 : 0 });
        return;
      }
      gsap.to(panel, {
        height: open ? "auto" : 0,
        autoAlpha: open ? 1 : 0,
        duration: 0.35,
        ease: "power3.out",
      });
    },
    { dependencies: [open, reduced] }
  );

  return (
    <div className="fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-4 sm:px-6">
      <div className="w-full max-w-3xl">
        <div className="flex h-16 items-center justify-between rounded-full border border-line bg-canvas/85 px-3 backdrop-blur-md sm:pl-6 sm:pr-3">
          <a
            href="#top"
            className="font-display text-[17px] font-bold tracking-[-0.02em] text-ink"
          >
            {profile.name.split(" ")[0]}
          </a>

          <nav className="hidden items-center gap-7 font-mono text-[12px] uppercase tracking-[0.12em] sm:flex">
            {nav.map((item) => {
              const on = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={on ? "true" : undefined}
                  className={`transition-colors ${on ? "text-accent" : "text-muted hover:text-ink"}`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-10 w-10 place-items-center rounded-full text-ink sm:hidden"
            >
              {open ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
            </button>
          </div>
        </div>

        <div
          ref={panelRef}
          className="overflow-hidden rounded-3xl sm:hidden"
          style={{ height: 0, opacity: 0 }}
        >
          <nav className="mt-3 flex flex-col gap-1 rounded-3xl border border-line bg-canvas/95 p-3 font-mono text-[13px] uppercase tracking-[0.12em] backdrop-blur-md">
            {nav.map((item) => {
              const on = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={on ? "true" : undefined}
                  className={`rounded-full px-4 py-2.5 transition-colors ${
                    on ? "bg-faint text-accent" : "text-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}
