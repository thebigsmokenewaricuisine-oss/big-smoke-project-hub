import { Facebook, Instagram } from "lucide-react";

import { brand, navigation } from "@/content/site";

import { Wordmark } from "./Wordmark";

const instagramUrl = "https://www.instagram.com/tbsnewaricuisine/";
const facebookUrl = "https://www.facebook.com/share/1MQ8RFLrTu/?mibextid=wwXIfr";

export function SiteFooter() {
  return (
    <footer className="bg-charcoal text-paper">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <Wordmark />
          <div className="flex flex-col gap-7 sm:flex-row sm:items-center sm:gap-10">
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
            <div className="flex flex-wrap gap-3">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Visit The Big Smoke Newari Cuisine on Instagram"
                className="inline-flex w-fit items-center gap-3 rounded-full border border-paper/25 px-6 py-4 text-base font-semibold transition-colors hover:border-brand hover:text-brand"
              >
                <Instagram aria-hidden="true" className="size-6" />
                Instagram
              </a>
              <a
                href={facebookUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Visit The Big Smoke Newari Cuisine on Facebook"
                className="inline-flex w-fit items-center gap-3 rounded-full border border-paper/25 px-6 py-4 text-base font-semibold transition-colors hover:border-brand hover:text-brand"
              >
                <Facebook aria-hidden="true" className="size-6" />
                Facebook
              </a>
            </div>
          </div>
        </div>
        <p className="mt-12 border-t border-paper/15 pt-8 text-xs font-semibold tracking-[0.28em] text-mist uppercase">
          {brand.footerLine}
        </p>
      </div>
    </footer>
  );
}
