import { promo } from "@/content/site";

import { Reveal } from "./Reveal";

/** The launch slogan, on a charcoal band between the two orange-red sections. */
export function Promo() {
  return (
    <section aria-labelledby="promo-heading" className="bg-charcoal text-paper">
      <Reveal className="mx-auto flex max-w-4xl flex-col items-center px-5 py-20 text-center sm:px-8 lg:py-28">
        <p className="text-xs font-semibold tracking-[0.28em] text-brand sm:text-sm">
          {promo.name}
        </p>
        <span aria-hidden="true" className="mt-6 h-px w-14 bg-brand" />
        <h2
          id="promo-heading"
          className="mt-8 font-display text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
        >
          {promo.headline}
        </h2>
        <p className="mt-8">
          <a
            href={promo.placeMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${promo.place} Opens Google Maps in a new tab`}
            className="inline-flex min-h-12 items-center rounded-full border border-paper/25 px-6 py-3 text-sm font-semibold transition-colors duration-300 hover:border-brand hover:text-brand sm:text-base motion-reduce:transition-none"
          >
            {promo.place}
          </a>
        </p>
        <p className="mt-8 text-lg leading-relaxed font-medium text-mist sm:text-xl">
          {promo.line}
        </p>
        <p className="mt-5 font-display text-3xl font-medium text-brand italic sm:text-4xl">
          {promo.signoff}
        </p>
      </Reveal>
    </section>
  );
}
