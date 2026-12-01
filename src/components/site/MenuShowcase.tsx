import * as Tabs from "@radix-ui/react-tabs";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

import { dishes, menu } from "@/content/site";

import { Eyebrow } from "./primitives";
import { Reveal } from "./Reveal";

const number = (index: number) => String(index + 1).padStart(2, "0");

/** The dish list is a column on wide screens, so arrow keys follow that direction. */
function useWideLayout() {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const update = () => setWide(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return wide;
}

export function MenuShowcase() {
  const [active, setActive] = useState(dishes[0]?.id ?? "");
  const wide = useWideLayout();
  const activeIndex = Math.max(
    0,
    dishes.findIndex((dish) => dish.id === active),
  );

  const step = (direction: 1 | -1) => {
    const next = dishes[(activeIndex + direction + dishes.length) % dishes.length];
    if (next) setActive(next.id);
  };

  return (
    <section id="menu" aria-labelledby="menu-heading" className="bg-ember text-paper">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-32">
        <Reveal className="max-w-3xl">
          <Eyebrow className="text-ink">{menu.eyebrow}</Eyebrow>
          <h2
            id="menu-heading"
            className="mt-6 font-display text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            {menu.heading}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed font-medium text-ink">{menu.intro}</p>
        </Reveal>

        <Reveal delay={100}>
          <Tabs.Root
            value={active}
            onValueChange={setActive}
            orientation={wide ? "vertical" : "horizontal"}
            className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
          >
            <Tabs.List
              aria-label="Dishes"
              className="-mx-5 flex gap-2 overflow-x-auto px-5 py-2 sm:mx-0 sm:flex-wrap sm:px-1 lg:flex-col lg:flex-nowrap lg:gap-0 lg:overflow-visible lg:p-0"
            >
              {dishes.map((dish, index) => (
                <Tabs.Trigger
                  key={dish.id}
                  value={dish.id}
                  className="group flex shrink-0 items-baseline gap-4 rounded-full border border-ink/40 px-5 py-2.5 text-left text-ink transition-colors duration-300 hover:border-ink motion-reduce:transition-none data-[state=active]:border-charcoal data-[state=active]:bg-charcoal data-[state=active]:text-paper lg:rounded-none lg:border-0 lg:border-b lg:border-ink/30 lg:px-0 lg:py-5 lg:data-[state=active]:border-paper lg:data-[state=active]:bg-transparent"
                >
                  <span className="hidden text-xs font-semibold tracking-[0.2em] lg:inline">
                    {number(index)}
                  </span>
                  <span className="font-display text-lg font-bold lg:text-4xl">{dish.name}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="ml-auto hidden size-6 self-center opacity-0 transition-opacity duration-300 group-data-[state=active]:opacity-100 motion-reduce:transition-none lg:block"
                  />
                </Tabs.Trigger>
              ))}
            </Tabs.List>

            <div className="overflow-hidden rounded-3xl bg-charcoal shadow-deep">
              {dishes.map((dish, index) => (
                <Tabs.Content key={dish.id} value={dish.id} className="motion-safe:animate-dish-in">
                  <article className="grid sm:grid-cols-2">
                    <img
                      src={dish.image}
                      alt={dish.alt}
                      width={1024}
                      height={1024}
                      loading="lazy"
                      className="aspect-square size-full object-cover sm:aspect-auto sm:min-h-[26rem]"
                    />
                    <div className="flex min-w-0 flex-col p-7 sm:p-9">
                      <p className="text-xs font-semibold tracking-[0.28em] text-mist uppercase">
                        {number(index)} · {dish.kind}
                      </p>
                      <h3 className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                        {dish.name}
                      </h3>
                      <p className="mt-5 text-base leading-relaxed text-mist">{dish.description}</p>
                      {dish.ingredients && dish.ingredients.length > 0 ? (
                        <div className="mt-6">
                          <h4 className="text-xs font-semibold tracking-[0.28em] uppercase">
                            Ingredients
                          </h4>
                          <ul className="mt-3 flex flex-wrap gap-2">
                            {dish.ingredients.map((ingredient) => (
                              <li
                                key={ingredient}
                                className="rounded-full border border-paper/25 px-3 py-1 text-sm text-mist"
                              >
                                {ingredient}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </div>
                  </article>
                </Tabs.Content>
              ))}

              <div className="flex items-center justify-between gap-4 border-t border-paper/15 px-7 py-5 sm:px-9">
                <p className="text-sm text-mist" aria-live="polite">
                  <span className="font-semibold text-paper">{number(activeIndex)}</span> /{" "}
                  {number(dishes.length - 1)}
                  <span className="sr-only">: {dishes[activeIndex]?.name}</span>
                </p>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous dish"
                    className="inline-flex size-12 items-center justify-center rounded-full border border-paper/30 transition-colors duration-300 hover:border-brand hover:bg-brand hover:text-ink motion-reduce:transition-none"
                  >
                    <ArrowLeft aria-hidden="true" className="size-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next dish"
                    className="inline-flex size-12 items-center justify-center rounded-full border border-paper/30 transition-colors duration-300 hover:border-brand hover:bg-brand hover:text-ink motion-reduce:transition-none"
                  >
                    <ArrowRight aria-hidden="true" className="size-5" />
                  </button>
                </div>
              </div>
            </div>
          </Tabs.Root>
        </Reveal>

        <p className="mt-8 text-sm font-medium text-ink">{menu.note}</p>
      </div>
    </section>
  );
}
