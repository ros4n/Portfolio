import { useCallback, useState } from "react";
import { christmas } from "../lib/season";

const STORAGE_KEY = "snow";

// No snow, and no switch for it, outside the season or with reduced motion.
const available = christmas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function stored() {
  try {
    return localStorage.getItem(STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

export function useSnow() {
  const [on, setOn] = useState(stored);
  const toggle = useCallback(() => {
    setOn((was) => {
      try {
        localStorage.setItem(STORAGE_KEY, was ? "off" : "on");
      } catch {
        /* blocked storage: the choice lasts for this visit only */
      }
      return !was;
    });
  }, []);
  return { available, falling: available && on, toggle };
}
