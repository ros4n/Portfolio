import { nav, profile } from "../data/site";
import { useScrollSpy } from "../hooks/useScrollSpy";
import ThemeToggle from "./ThemeToggle";

const IDS = nav.map((item) => item.id);

export default function Nav({ theme, onToggleTheme }) {
  const active = useScrollSpy(IDS);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#top" className="whitespace-nowrap text-[17px] font-medium text-ink">
          <span className="sm:hidden">{profile.name.split(" ")[0]}</span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>
        <div className="flex items-center gap-2 sm:gap-6">
          <nav aria-label="Primary" className="flex items-center gap-4 text-[14px] sm:gap-6">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
                className={`transition-colors duration-150 ${
                  active === item.id ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  );
}
