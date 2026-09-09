import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "theme";

// Dark is the brand default; only an explicit `prefers-color-scheme: light`
// (with no stored override) starts the visitor in light.
function getSystemTheme() {
  if (typeof window === "undefined" || !window.matchMedia) return "dark";
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function getStored() {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === "light" || v === "dark" ? v : null;
  } catch {
    return null;
  }
}

/**
 * Light/dark theme with an explicit user override.
 * No stored value => follow the OS (CSS handles it); the toggle writes an override.
 */
export function useTheme() {
  const [theme, setThemeState] = useState(() => getStored() ?? getSystemTheme());
  const [isExplicit, setIsExplicit] = useState(() => getStored() != null);

  // Reflect the resolved theme onto <html> only when the user has chosen one,
  // so an un-toggled visit keeps following prefers-color-scheme.
  useEffect(() => {
    const root = document.documentElement;
    if (isExplicit) {
      root.dataset.theme = theme;
    } else {
      delete root.dataset.theme;
    }
  }, [theme, isExplicit]);

  // If the visitor never overrode, keep in sync with OS changes.
  useEffect(() => {
    if (isExplicit || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const onChange = (e) => setThemeState(e.matches ? "light" : "dark");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [isExplicit]);

  const toggle = useCallback(() => {
    setThemeState((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* private mode / blocked storage: override lasts for the session only */
      }
      return next;
    });
    setIsExplicit(true);
  }, []);

  return { theme, toggle };
}
