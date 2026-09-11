import { lazy, Suspense, useEffect, useState } from "react";
import Cursor from "./components/Cursor";
import Loader from "./components/Loader";
import ScrollProgress from "./components/ScrollProgress";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Work from "./components/Work";
import About from "./components/About";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { skills } from "./data/site";
import { useTheme } from "./hooks/useTheme";
import { useReducedMotion } from "./lib/useReducedMotion";
import { useLenis } from "./lib/useLenis";
import { useAnchorScroll } from "./lib/useAnchorScroll";
import { ScrollTrigger } from "./lib/gsap";

// The WebGL backdrop (three + fiber) is a big, non-critical dependency, so it
// loads in its own chunk after the page is interactive.
const Backdrop = lazy(() => import("./three/Backdrop"));

function sessionSeenLoader() {
  try {
    return sessionStorage.getItem("rp_loaded") === "1";
  } catch {
    return false;
  }
}

const marqueeItems = [...new Set(skills.flatMap((group) => group.items))];

export default function App() {
  const reduced = useReducedMotion();
  const { theme, toggle } = useTheme();
  const [loaded, setLoaded] = useState(() => reduced || sessionSeenLoader());
  const lenisRef = useLenis(!reduced);
  useAnchorScroll(lenisRef);

  // Recompute scroll-driven positions once the intro releases the scroll lock
  // and once webfonts have settled, so nothing measures against a stale layout.
  useEffect(() => {
    if (!loaded) return;
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [loaded]);

  return (
    <>
      <ScrollProgress />
      {!loaded && <Loader onDone={() => setLoaded(true)} />}
      {reduced ? (
        <div className="backdrop-fallback" aria-hidden="true" />
      ) : (
        <Suspense fallback={<div className="backdrop-fallback" aria-hidden="true" />}>
          <Backdrop theme={theme} reduced={reduced} />
        </Suspense>
      )}
      <Cursor reduced={reduced} />

      <a className="skip-link" href="#work">
        Skip to content
      </a>
      <Nav theme={theme} onToggleTheme={toggle} />

      <div className="relative z-10 pt-28">
        <main>
          <Hero />
          <Marquee items={marqueeItems} />
          <Work />
          <About />
          <Skills />
          <Contact />
          <Footer />
        </main>
      </div>
    </>
  );
}
