/**
 * All public site copy, navigation and imagery live here so they can be replaced in one place.
 * Restaurant menu items and prices are intentionally empty until the owner supplies the
 * confirmed menu. Do not publish sample dishes, placeholder prices or invented contact details.
 */
import heroImage from "@/assets/hero-newari-spread.jpg";

export const brand = {
  name: "The Big Smoke",
  fullName: "The Big Smoke Newari Cuisine",
  descriptor: "Newari Cuisine · Thamel",
  footerLine: "The Big Smoke · Purple Haze, Thamel · Kathmandu",
} as const;

export const navigation = [
  { label: "Our menu", href: "/menu" },
  { label: "Find us", href: "/#location" },
] as const;

export const hero = {
  eyebrow: "A taste of heritage",
  intro:
    "Newari cooking from the Kathmandu Valley, served in the heart of Thamel. Smoke from the grill, bold spice and plates made for sharing.",
  image: heroImage,
  imageAlt: "Illustrative photo of a Newari spread on brass plates",
} as const;

export const location = {
  eyebrow: "Find us",
  heading: "Find us in Thamel.",
  intro: "Look for us at the front premises of Purple Haze Rock Bar.",
  name: "The Big Smoke Newari Cuisine",
  lines: ["At the front premises of Purple Haze Rock Bar", "Thamel, Kathmandu, Nepal"],
  facts: [
    { label: "Neighbourhood", value: "Thamel" },
    { label: "Landmark", value: "Purple Haze Rock Bar" },
    { label: "City", value: "Kathmandu, Nepal" },
  ],
} as const;
