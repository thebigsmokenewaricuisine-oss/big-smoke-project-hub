import { gallery } from "@/content/site";
import { cn } from "@/lib/utils";

import { Eyebrow } from "./primitives";
import { Reveal } from "./Reveal";

/** Mosaic placement per image, in order. */
const placement = ["row-span-2", "md:col-span-2", "", "", "md:col-span-2"];

export function Gallery() {
  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="bg-paper text-charcoal">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-32">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow className="text-brand-deep">{gallery.eyebrow}</Eyebrow>
            <h2
              id="gallery-heading"
              className="mt-6 font-display text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
            >
              {gallery.heading}
            </h2>
          </div>
          <p className="max-w-xs text-sm text-muted-foreground">{gallery.note}</p>
        </Reveal>

        <Reveal delay={100}>
          <ul className="mt-12 grid auto-rows-[10.5rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] sm:gap-4 md:grid-cols-4 lg:auto-rows-[17rem]">
            {gallery.images.map((image, index) => (
              <li
                key={image.src}
                className={cn("group overflow-hidden bg-charcoal", placement[index])}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
