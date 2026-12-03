import { ArrowUpRight } from "lucide-react";

import { hero } from "@/content/site";

import { CtaLink } from "./primitives";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ember text-paper">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pt-14 pb-16 sm:px-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 lg:pt-20 lg:pb-24">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-3 rounded-full bg-charcoal px-5 py-2 text-xs font-semibold tracking-[0.28em] uppercase">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
            {hero.eyebrow}
          </p>
          <h1 className="mt-8 font-display text-[clamp(3.25rem,9.5vw,7.5rem)] leading-[0.95] font-extrabold tracking-tight text-balance">
            Fire, flavour <span className="font-medium italic">&amp;&nbsp;heritage.</span>
          </h1>
          <p className="mt-7 flex items-center gap-4 font-display text-2xl font-semibold text-ink italic sm:text-3xl">
            <span aria-hidden="true" className="h-px w-10 shrink-0 bg-ink" />
            {hero.tagline}
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed font-medium text-ink sm:text-xl">
            {hero.intro}
          </p>
          <div className="mt-10 flex justify-center">
            <CtaLink href="/menu" className="group min-h-16 px-12 text-lg">
              Our menu
              <ArrowUpRight
                aria-hidden="true"
                className="size-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transition-none"
              />
            </CtaLink>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -right-4 -bottom-4 h-full w-full rounded-t-[999px] bg-charcoal sm:-right-6 sm:-bottom-6"
          />
          <img
            src={hero.image}
            alt={hero.imageAlt}
            width={1152}
            height={1440}
            fetchPriority="high"
            className="relative aspect-4/5 w-full rounded-t-[999px] object-cover shadow-deep"
          />
        </div>
      </div>
    </section>
  );
}
