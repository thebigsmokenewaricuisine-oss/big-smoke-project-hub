import { Moon, Sun } from "lucide-react";

import { toggleTheme } from "@/lib/theme";

/** Header switch between light and dark mode. Both icons render; CSS shows the right one. */
export function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={() => toggleTheme()}
      aria-label="Switch between light and dark mode"
      className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-foreground/30 transition-colors duration-300 hover:border-brand hover:text-brand-deep motion-reduce:transition-none"
    >
      <Moon aria-hidden="true" className="size-5 dark:hidden" />
      <Sun aria-hidden="true" className="hidden size-5 dark:block" />
    </button>
  );
}
