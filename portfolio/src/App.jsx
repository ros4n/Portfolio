import { lazy, Suspense } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Work from "./components/Work";
import About from "./components/About";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import LayerSwitch from "./components/LayerSwitch";
import { useLayer } from "./hooks/useLayer";
import { useTheme } from "./hooks/useTheme";

const ApiView = lazy(() => import("./views/ApiView"));
const DataView = lazy(() => import("./views/DataView"));

export default function App() {
  const { theme, toggle } = useTheme();
  const { layer, go } = useLayer();

  // In-page links lead to sections of the interface, whichever layer is showing.
  const onAnchor = (e) => {
    const href = e.target.closest?.('a[href^="#"]')?.getAttribute("href");
    if (!href || layer === "interface") return;
    e.preventDefault();
    go("interface", () => document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "instant" }));
  };

  return (
    <div onClick={onAnchor}>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-canvas"
      >
        Skip to content
      </a>
      <Nav theme={theme} onToggleTheme={toggle} layer={layer} />
      <main>
        {layer === "interface" ? (
          <>
            <Hero />
            <Work />
            <About />
            <Skills />
            <Contact />
          </>
        ) : (
          <Suspense fallback={<div className="view" />}>{layer === "api" ? <ApiView /> : <DataView />}</Suspense>
        )}
      </main>
      <Footer />
      <LayerSwitch layer={layer} onChange={go} />
    </div>
  );
}
