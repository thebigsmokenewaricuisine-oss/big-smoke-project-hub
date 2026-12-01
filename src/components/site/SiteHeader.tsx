import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { navigation } from "@/content/site";

import { CtaLink } from "./primitives";
import { Wordmark } from "./Wordmark";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-charcoal text-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-paper focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-charcoal"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Wordmark />

        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-2 text-sm font-medium tracking-wide"
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100 motion-reduce:transition-none"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <CtaLink href="#menu" tone="paper" className="hidden min-h-11 px-6 sm:inline-flex">
            View the menu
          </CtaLink>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-paper/30 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-paper/15 px-5 pt-2 pb-6 md:hidden"
      >
        <ul>
          {navigation.map((item) => (
            <li key={item.href} className="border-b border-paper/15">
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-4 font-display text-2xl"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <CtaLink href="#menu" tone="paper" className="mt-6 w-full" onClick={() => setOpen(false)}>
          View the menu
        </CtaLink>
      </nav>
    </header>
  );
}
