/**
 * All site copy, navigation and imagery live here so they can be replaced in one place.
 *
 * IMAGERY: every image below is an illustrative placeholder, not a photograph of the
 * restaurant or its dishes. Swap the imports for real photography when it is available.
 * COPY: dish descriptions are drafts pending the restaurant's confirmation. No prices,
 * opening hours or contact details are published until they are confirmed.
 */
import heroImage from "@/assets/hero-newari-spread.jpg";
import storyImage from "@/assets/story-kitchen-fire.jpg";
import choilaImage from "@/assets/dish-choila.jpg";
import baraImage from "@/assets/dish-bara.jpg";
import chatamariImage from "@/assets/dish-chatamari.jpg";
import samayBajiImage from "@/assets/dish-samay-baji.jpg";
import yomariImage from "@/assets/dish-yomari.jpg";
import sekuwaImage from "@/assets/dish-sekuwa.jpg";
import spicesImage from "@/assets/gallery-spices.jpg";
import embersImage from "@/assets/gallery-embers.jpg";
import sharedTableImage from "@/assets/gallery-shared-table.jpg";

export type Dish = {
  id: string;
  name: string;
  kind: string;
  description: string;
  image: string;
  alt: string;
  /** Only list ingredients the restaurant has confirmed. */
  ingredients?: readonly string[];
};

export const brand = {
  name: "The Big Smoke",
  fullName: "The Big Smoke Newari Cuisine",
  descriptor: "Newari Cuisine · Thamel",
  footerLine: "The Big Smoke · Purple Haze, Thamel · Kathmandu",
} as const;

export const navigation = [
  { label: "Story", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Find us", href: "#location" },
] as const;

export const hero = {
  eyebrow: "A taste of heritage",
  intro:
    "Newari cooking from the Kathmandu Valley, served in the heart of Thamel. Smoke from the grill, bold spice and plates made for sharing.",
  cta: { label: "Explore our menu", href: "#menu" },
  secondary: { label: "Read our story", href: "#story" },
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

export const menu = {
  eyebrow: "The menu",
  heading: "Six plates from the Newari table.",
  intro: "A first look at what comes out of our kitchen. Choose a dish to see more.",
  note: "Images are illustrative.",
} as const;

export const dishes: readonly Dish[] = [
  {
    id: "choila",
    name: "Choila",
    kind: "From the fire",
    description:
      "Grilled meat, dressed while still warm in a spiced marinade. Smoky, fiery and made for sharing.",
    image: choilaImage,
    alt: "Illustrative photo of choila, spiced grilled meat in a brass bowl",
  },
  {
    id: "bara",
    name: "Bara",
    kind: "Savoury",
    description:
      "A savoury lentil pancake, cooked on the griddle until crisp outside and soft within.",
    image: baraImage,
    alt: "Illustrative photo of bara, golden lentil pancakes on a brass plate",
  },
  {
    id: "chatamari",
    name: "Chatamari",
    kind: "Savoury",
    description: "A thin rice-flour crêpe with lacy, crisp edges, finished with a savoury topping.",
    image: chatamariImage,
    alt: "Illustrative photo of chatamari, a rice-flour crêpe with topping",
  },
  {
    id: "samay-baji",
    name: "Samay Baji",
    kind: "Feast platter",
    description:
      "The Newari feast plate: beaten rice at the centre, surrounded by an assortment of small dishes.",
    image: samayBajiImage,
    alt: "Illustrative photo of samay baji, beaten rice surrounded by small dishes",
  },
  {
    id: "yomari",
    name: "Yomari",
    kind: "Sweet",
    description: "A steamed rice-flour dumpling, shaped by hand around a sweet filling.",
    image: yomariImage,
    alt: "Illustrative photo of yomari, steamed rice-flour dumplings",
  },
  {
    id: "sekuwa",
    name: "Sekuwa",
    kind: "From the fire",
    description: "Marinated meat, skewered and grilled over open flame until charred at the edges.",
    image: sekuwaImage,
    alt: "Illustrative photo of sekuwa, grilled meat skewers over embers",
  },
];

export const gallery = {
  eyebrow: "Gallery",
  heading: "Smoke, spice & shared plates.",
  note: "Illustrative imagery, not photographs of the restaurant.",
  images: [
    { src: spicesImage, alt: "Illustrative photo of spices in brass bowls" },
    { src: embersImage, alt: "Illustrative photo of a grill over glowing embers" },
    { src: sekuwaImage, alt: "Illustrative photo of meat skewers on the grill" },
    { src: yomariImage, alt: "Illustrative photo of steamed dumplings on a brass plate" },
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
