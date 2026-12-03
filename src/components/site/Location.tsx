import { MapPin } from "lucide-react";

import { location } from "@/content/site";

import { Eyebrow } from "./primitives";
import { Reveal } from "./Reveal";

export function Location() {
  const [landmarkLine, ...otherLines] = location.lines;

  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="scroll-mt-18 overflow-hidden bg-ember text-paper"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-24 lg:py-28">
        <Reveal className="min-w-0">
          <Eyebrow className="text-ink">{location.eyebrow}</Eyebrow>
          <h2
            id="location-heading"
            className="mt-7 font-display text-5xl leading-[1.02] font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl"
          >
            {location.heading}
          </h2>
          <p className="mt-7 max-w-md text-lg leading-relaxed font-medium text-pretty text-ink sm:text-xl">
            {location.intro}
          </p>
        </Reveal>

        <Reveal delay={100} className="min-w-0">
          <div className="relative mr-3 sm:mr-5">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl bg-charcoal sm:translate-x-5 sm:translate-y-5"
            />
            <div className="relative rounded-3xl bg-card p-7 text-card-foreground shadow-deep sm:p-10">
              <div className="flex items-start gap-5">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-charcoal text-paper dark:bg-brand dark:text-ink">
                  <MapPin aria-hidden="true" className="size-5" />
                </span>
                <address className="min-w-0 not-italic">
                  <p className="font-display text-2xl leading-tight font-bold text-balance sm:text-3xl">
                    {location.name}
                  </p>
                  <p className="mt-4 text-base leading-relaxed font-medium sm:text-lg">
                    {landmarkLine}
                  </p>
                  {otherLines.map((line) => (
                    <p key={line} className="mt-1 text-base leading-relaxed text-muted-foreground">
                      {line}
                    </p>
                  ))}
                </address>
              </div>

              <dl className="mt-9 divide-y divide-border border-t border-border">
                {location.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-6 py-4 last:pb-0"
                  >
                    <dt className="text-[0.6875rem] font-semibold tracking-[0.24em] text-muted-foreground uppercase">
                      {fact.label}
                    </dt>
                    <dd className="text-right font-display text-lg font-semibold">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
