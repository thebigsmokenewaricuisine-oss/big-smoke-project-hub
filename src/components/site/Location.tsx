import { MapPin } from "lucide-react";

import { location } from "@/content/site";

import { Eyebrow } from "./primitives";
import { Reveal } from "./Reveal";

export function Location() {
  return (
    <section id="location" aria-labelledby="location-heading" className="bg-ember text-paper">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-32">
        <Reveal>
          <Eyebrow className="text-ink">{location.eyebrow}</Eyebrow>
          <h2
            id="location-heading"
            className="mt-6 font-display text-5xl leading-[1] font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl"
          >
            {location.heading}
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed font-medium text-ink sm:text-xl">
            {location.intro}
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="bg-paper p-8 text-charcoal shadow-deep sm:p-11">
            <MapPin aria-hidden="true" className="size-7 text-brand-deep" />
            <address className="mt-6 not-italic">
              <p className="font-display text-3xl leading-tight font-bold sm:text-4xl">
                {location.name}
              </p>
              {location.lines.map((line) => (
                <p key={line} className="mt-2 text-lg text-muted-foreground first-of-type:mt-4">
                  {line}
                </p>
              ))}
            </address>
            <dl className="mt-9 divide-y divide-border border-t border-border">
              {location.facts.map((fact) => (
                <div key={fact.label} className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="text-xs font-semibold tracking-[0.24em] text-muted-foreground uppercase">
                    {fact.label}
                  </dt>
                  <dd className="text-right font-medium">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
