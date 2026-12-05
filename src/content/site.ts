/**
 * All public site copy, navigation and imagery live here so they can be replaced in one place.
 * Restaurant menu items and prices are intentionally empty until the owner supplies the
 * confirmed menu. Do not publish sample dishes, placeholder prices or invented contact details.
 */
import logoAsset from "@/assets/big-smoke-logo.png.asset.json";
import heroImage from "@/assets/hero-newari-spread.jpg";

export const brand = {
  name: "The Big Smoke",
  fullName: "The Big Smoke Newari Cuisine",
  descriptor: "Newari Cuisine · Thamel",
  /** Shown beside the logo in the header: the owner asked for "Thamel" to be left out there. */
  headerDescriptor: "Newari Cuisine",
  /** Official primary logo (colour symbol, black lettering): light backgrounds only. */
  logo: { src: logoAsset.url, width: 800, height: 292 },
  footerLine: "The Big Smoke · Purple Haze, Thamel · Kathmandu",
} as const;

export const navigation = [
  { label: "Find us", href: "/#location" },
] as const;

export const hero = {
  eyebrow: "A taste of heritage",
  tagline: "Okhaldhunga's Taste",
  intro:
    "Newari cooking from the Kathmandu Valley, served in the heart of Thamel. Smoke from the grill, bold spice and plates made for sharing.",
  image: heroImage,
  imageAlt: "Illustrative photo of a Newari spread served on leaf plates",
} as const;

/** Launch slogan. Wording and punctuation are the owner's: do not edit. */
export const promo = {
  name: "THE BIG SMOKE NEWARI CUISINE",
  headline: "A new taste of tradition is coming to Thamel.",
  place: "📍Purple Haze Eating Street, Thamel, Kathmandu.",
  /** Google Maps search for the exact landmark the owner named; opens from the place line. */
  placeMapUrl:
    "https://www.google.com/maps/search/?api=1&query=Purple%20Haze%20Rock%20Bar%2C%20Paryatan%20Marg%2C%20Thamel%2C%20Kathmandu",
  line: "Stay hungry. Stay curious. The smoke is rising.",
  signoff: "Newari hits different.",
} as const;

/**
 * Google review button. Paste the official Google review link (starting with https://)
 * into `url` to switch the button on. While it is empty the button stays visible but
 * does not go anywhere. Never put a guessed or generic Google address here.
 */
export const googleReview: { label: string; url: string; pendingNotice: string } = {
  label: "Leave us a Google Review",
  url: "",
  pendingNotice: "Our Google review page is coming soon.",
};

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

/**
 * Only facts already confirmed elsewhere in this file. Opening hours, reservations,
 * ordering and contact details are not confirmed, so no answer may state them.
 */
export const faq = {
  eyebrow: "Good to know",
  heading: "Frequently asked questions",
  /** Label of the button that opens the questions; they are not shown on the page itself. */
  buttonLabel: "Frequently asked questions",
  items: [
    {
      question: "Where are you located?",
      answer:
        "The Big Smoke Newari Cuisine is at the front premises of Purple Haze Rock Bar in Thamel, Kathmandu, Nepal.",
    },
    {
      question: "How do I find you?",
      answer:
        "We are in the heart of Thamel. Look for Purple Haze Rock Bar and you will find us at its front premises.",
    },
    {
      question: "What kind of food do you serve?",
      answer: "We serve Newari cuisine from the Kathmandu Valley.",
    },
    {
      question: "Do you have a menu?",
      answer: "Our menu is being finalised and will be shared soon.",
    },
    {
      question: "What are your opening hours, and can I reserve or order?",
      answer:
        "For opening hours, reservations and ordering, please check back soon or contact us directly.",
    },
  ],
} as const;
