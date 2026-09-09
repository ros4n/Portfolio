import { nav, profile } from "../data/site";
import { useScrollSpy } from "../hooks/useScrollSpy";
import ThemeToggle from "./ThemeToggle";

const IDS = nav.map((n) => n.id);

/**
 * Compact fixed header for screens below `lg`, where the sticky <SideRail> is
 * hidden: wordmark, theme toggle, and a horizontal scrollspy nav row.
 */
export default function Header({ theme, onToggleTheme }) {
  const active = useScrollSpy(IDS);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-canvas/85 backdrop-blur-md lg:hidden">
      <div className="u-container flex h-14 items-center justify-between">
        <a
          href="#top"
          className="font-display text-[15px] font-bold tracking-[-0.02em] text-ink"
        >
          {profile.name}
        </a>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>
      <nav className="u-container flex gap-6 overflow-x-auto border-t border-line py-2.5 text-[12px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {nav.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`shrink-0 font-mono uppercase tracking-[0.12em] transition-colors ${
              active === item.id ? "text-accent" : "text-muted"
            }`}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
