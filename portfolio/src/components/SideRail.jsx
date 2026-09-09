import { nav, profile } from "../data/site";
import { useScrollSpy } from "../hooks/useScrollSpy";
import ThemeToggle from "./ThemeToggle";

const IDS = nav.map((n) => n.id);

/**
 * Desktop-only sticky left column: name, role, statement, a vertical scrollspy
 * nav whose rule grows for the active section, socials, and the theme toggle.
 * Below `lg` this is hidden and <Header> takes over.
 */
export default function SideRail({ theme, onToggleTheme }) {
  const active = useScrollSpy(IDS);

  return (
    <aside className="hidden lg:flex lg:sticky lg:top-0 lg:h-svh lg:flex-col lg:justify-between lg:py-16">
      <div>
        <a
          href="#top"
          className="block font-display text-[clamp(2rem,2.5vw,2.7rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-ink"
        >
          {profile.name}
        </a>
        <p className="mt-3 max-w-[24ch] text-[13px] leading-relaxed text-muted">
          {profile.role}
        </p>
        <p className="mt-6 max-w-[24ch] text-[15px] leading-snug text-ink">
          {profile.statement}
        </p>

        <nav className="mt-12 flex flex-col gap-4">
          {nav.map((item) => {
            const on = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={on ? "true" : undefined}
                className="group flex items-center gap-4"
              >
                <span
                  className={`h-px transition-all duration-300 ${
                    on
                      ? "w-16 bg-ink"
                      : "w-8 bg-muted group-hover:w-12 group-hover:bg-ink"
                  }`}
                />
                <span
                  className={`font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    on ? "text-ink" : "text-muted group-hover:text-ink"
                  }`}
                >
                  {item.label}
                </span>
              </a>
            );
          })}
        </nav>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex gap-5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            className="transition-colors hover:text-ink"
          >
            GitHub
          </a>
          <a href={`mailto:${profile.email}`} className="transition-colors hover:text-ink">
            Email
          </a>
        </div>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>
    </aside>
  );
}
