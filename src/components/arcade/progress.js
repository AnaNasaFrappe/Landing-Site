import { useState } from "react";

// Best stars per level, remembered in this browser. Storage can be blocked (private mode), so it's best-effort.
export const useProgress = (key) => {
  const [stars, setStars] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? {};
    } catch {
      return {};
    }
  });
  const record = (idx, s) => {
    if ((stars[idx] ?? 0) >= s) return;
    const next = { ...stars, [idx]: s };
    setStars(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      /* progress just won't persist */
    }
  };
  return [stars, record];
};

export const isUnlocked = (stars, i) => i === 0 || (stars[i - 1] ?? 0) > 0;
