import { nav, profile } from "../data/site";
import { useScrollSpy } from "../hooks/useScrollSpy";
import ThemeToggle from "./ThemeToggle";

const IDS = nav.map((n) => n.id);

export default function Header({ theme, onToggleTheme }) {
  const active = useScrollSpy(IDS);

  const scrollTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    history.replaceState(null, "", location.pathname + location.search);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-hairline bg-paper/80 backdrop-blur-md">
      <div className="u-container flex h-16 items-center justify-between">
        <a
          href="#top"
          onClick={scrollTop}
          className="font-display text-[15px] font-semibold tracking-[-0.02em] text-ink"
        >
          {profile.name}
        </a>

        <div className="flex items-center gap-6 sm:gap-8">
          <nav className="hidden items-center gap-7 text-[13px] sm:flex">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`transition-colors ${
                  active === item.id ? "text-accent" : "text-muted hover:text-ink"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>

      <nav className="u-container flex gap-7 overflow-x-auto border-t border-hairline py-2.5 text-[13px] sm:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {nav.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`shrink-0 transition-colors ${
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
