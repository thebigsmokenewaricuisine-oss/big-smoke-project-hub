import { story } from "@/content/site";

import { Eyebrow } from "./primitives";
import { Reveal } from "./Reveal";

export function Story() {
  return (
    <section id="story" aria-labelledby="story-heading" className="bg-charcoal text-paper">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20 lg:py-32">
        <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -top-4 -left-4 h-2/3 w-2/3 bg-brand sm:-top-6 sm:-left-6"
          />
          <img
            src={story.image}
            alt={story.imageAlt}
            width={1024}
            height={1280}
            loading="lazy"
            className="relative aspect-4/5 w-full object-cover"
          />
        </Reveal>

        <div className="min-w-0">
          <Reveal>
            <Eyebrow>{story.eyebrow}</Eyebrow>
            <p
              lang="ne"
              className="mt-8 font-[family-name:var(--font-nepali-display)] text-2xl font-medium text-mist"
            >
              {story.nepaliAccent}
            </p>
            <h2
              id="story-heading"
              className="mt-3 font-display text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
            >
              {story.heading}
            </h2>
          </Reveal>
          <Reveal delay={100} className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-mist">
            {story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
          <Reveal delay={200}>
            <dl className="mt-12 grid gap-8 border-t border-paper/20 pt-10 sm:grid-cols-3">
              {story.pillars.map((pillar, index) => (
                <div key={pillar.title}>
                  <dt className="font-display text-2xl font-bold">
                    <span
                      aria-hidden="true"
                      className="mb-3 block font-sans text-xs font-semibold tracking-[0.28em] text-mist"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {pillar.title}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-mist">{pillar.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
