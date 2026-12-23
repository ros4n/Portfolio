import { nav, profile } from "../data/site";
import { useScrollSpy } from "../hooks/useScrollSpy";
import LayerSwitch from "./LayerSwitch";
import ThemeToggle from "./ThemeToggle";

const IDS = nav.map((item) => item.id);

export default function Nav({ theme, onToggleTheme, layer, onLayer }) {
  const active = useScrollSpy(IDS, layer === "interface");

  return (
    <header className="site-nav">
      <div className="wrap flex h-14 items-center justify-between gap-3">
        <a href="#top" className="whitespace-nowrap text-[17px] font-semibold text-ink">
          <span className="sm:hidden">{profile.name.split(" ")[0]}</span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>
        <div className="flex items-center gap-1 min-[375px]:gap-2 sm:gap-6">
          <nav aria-label="Primary" className="flex items-center gap-3 text-[14px] min-[375px]:gap-4 sm:gap-6 sm:text-[15px]">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
                className={`transition-colors duration-150 ${item.id === "work" ? "max-[359px]:hidden" : ""} ${
                  active === item.id ? "text-accent" : "text-soft hover:text-ink"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="max-lg:hidden">
            <LayerSwitch layer={layer} onChange={onLayer} />
          </div>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  );
}
