/**
 * Light / dark mode. The visitor's saved choice wins; with none saved, the mode follows
 * their system setting. Browser APIs are only touched inside functions (never at module scope).
 */
export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "big-smoke-theme";
const SYSTEM_DARK = "(prefers-color-scheme: dark)";

/** The rule: a saved choice wins, otherwise the system setting decides. */
export function resolveTheme(saved: string | null, systemPrefersDark: boolean): Theme {
  if (saved === "light" || saved === "dark") return saved;
  return systemPrefersDark ? "dark" : "light";
}

/** Runs in <head> before first paint. Mirrors resolveTheme. */
export const themeBootScript = `(function(){try{var s=localStorage.getItem("${THEME_STORAGE_KEY}");var d=s==="dark"||(s!=="light"&&matchMedia("${SYSTEM_DARK}").matches);document.documentElement.classList.toggle("dark",d)}catch(e){}})()`;

function readSaved(): string | null {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    return null;
  }
}

function apply(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
}

/** Keeps following system changes (a choice saved earlier still wins). Returns a cleanup. */
export function followSystemTheme(): () => void {
  const media = window.matchMedia(SYSTEM_DARK);
  const sync = () => apply(resolveTheme(readSaved(), media.matches));
  sync();
  media.addEventListener("change", sync);
  return () => media.removeEventListener("change", sync);
}
