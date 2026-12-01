import { brand, navigation } from "@/content/site";

import { Wordmark } from "./Wordmark";

export function SiteFooter() {
  return (
    <footer className="bg-charcoal text-paper">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <Wordmark />
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="underline decoration-transparent underline-offset-8 transition-colors duration-300 hover:decoration-brand motion-reduce:transition-none"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-12 border-t border-paper/15 pt-8 text-xs font-semibold tracking-[0.28em] text-mist uppercase">
          {brand.footerLine}
        </p>
      </div>
    </footer>
  );
}
