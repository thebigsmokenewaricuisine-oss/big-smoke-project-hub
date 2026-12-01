/**
 * All public site copy, navigation and imagery live here so they can be replaced in one place.
 * Restaurant menu items and prices are intentionally empty until the owner supplies the
 * confirmed menu. Do not publish sample dishes, placeholder prices or invented contact details.
 */
import heroImage from "@/assets/hero-newari-spread.jpg";
import storyImage from "@/assets/story-kitchen-fire.jpg";
import spicesImage from "@/assets/gallery-spices.jpg";
import embersImage from "@/assets/gallery-embers.jpg";
import sharedTableImage from "@/assets/gallery-shared-table.jpg";

export const brand = {
  name: "The Big Smoke",
  fullName: "The Big Smoke Newari Cuisine",
  descriptor: "Newari Cuisine · Thamel",
  footerLine: "The Big Smoke · Purple Haze, Thamel · Kathmandu",
} as const;

export const navigation = [
  { label: "Story", href: "/#story" },
  { label: "Our menu", href: "/menu" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Find us", href: "/#location" },
] as const;

export const hero = {
  eyebrow: "A taste of heritage",
  intro:
    "Newari cooking from the Kathmandu Valley, served in the heart of Thamel. Smoke from the grill, bold spice and plates made for sharing.",
  image: heroImage,
  imageAlt: "Illustrative photo of a Newari spread on brass plates",
} as const;

export const story = {
  eyebrow: "Our story",
  nepaliAccent: "नेवारी भोजन",
  heading: "Rooted in tradition. Served with fire.",
  paragraphs: [
    "Newari cuisine belongs to the Newar community of the Kathmandu Valley. It is food for gathering: many small dishes, strong flavours and a table that is meant to be shared.",
    "The Big Smoke brings that spirit to Thamel. The grill sits at the centre of what we do, and every plate is made to be passed around.",
  ],
  pillars: [
    { title: "Fire", text: "Cooking led by the grill, the flame and the smoke." },
    { title: "Flavour", text: "Bold spice, sharp pickles and deep, savoury heat." },
    { title: "Heritage", text: "Dishes drawn from the Newari table." },
  ],
  image: storyImage,
  imageAlt: "Illustrative photo of dough being shaped beside a wood fire",
} as const;

export const gallery = {
  eyebrow: "Gallery",
  heading: "Smoke, spice & shared plates.",
  note: "Illustrative imagery, not photographs of the restaurant.",
  images: [
    { src: spicesImage, alt: "Illustrative photo of spices in brass bowls" },
    { src: embersImage, alt: "Illustrative photo of a grill over glowing embers" },
    { src: sharedTableImage, alt: "Illustrative photo of a shared table of brass plates" },
  ],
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
