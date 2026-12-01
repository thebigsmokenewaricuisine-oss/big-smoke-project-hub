import { createFileRoute } from "@tanstack/react-router";

import { Gallery } from "@/components/site/Gallery";
import { Hero } from "@/components/site/Hero";
import { Location } from "@/components/site/Location";
import { MenuShowcase } from "@/components/site/MenuShowcase";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Story } from "@/components/site/Story";

const title = "The Big Smoke Newari Cuisine — Thamel, Kathmandu";
const description =
  "Fire, flavour and heritage. Newari cuisine in Thamel, Kathmandu, at the front premises of Purple Haze Rock Bar.";

// No og:image here: the hero is a bundled placeholder, so hosting supplies the share image.
export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Restaurant",
          name: "The Big Smoke Newari Cuisine",
          servesCuisine: "Newari",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Kathmandu",
            addressCountry: "NP",
          },
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Story />
        <MenuShowcase />
        <Gallery />
        <Location />
      </main>
      <SiteFooter />
    </>
  );
}
