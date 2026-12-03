import type { SiteImage } from "./types";

/** Editable homepage copy and image slots. */
export const homeContent = {
  hero: {
    eyebrow: "Home décor, thoughtfully chosen",
    title: "Make every room feel like home.",
    text: "Vases, soft textiles, warm lighting and table pieces in calm, natural tones, chosen to work together and fit the way you live.",
    primaryCta: { label: "Shop the collection", href: "/shop" },
    secondaryCta: { label: "About us", href: "/about" },
    image: {
      alt: "Bright neutral living room interior",
      format: "landscape",
      src: "/images/hero-living-room.webp",
    } satisfies SiteImage,
  },
  promo: {
    eyebrow: "Featured collection",
    title: "Set the table for everyday meals",
    text: "Acacia wood serving boards and reactive glaze stoneware plates for weeknight dinners and easy hosting.",
    cta: { label: "Shop Kitchen & Dining", href: "/collections/kitchen-and-dining" },
    image: {
      alt: "Acacia wood serving boards on a table",
      format: "landscape",
      src: "/images/acacia-serving-boards.webp",
    } satisfies SiteImage,
  },
  intro: {
    eyebrow: "About DecorHomeIt",
    title: "Simple pieces for a home that feels like yours",
    text: [
      "DecorHomeIt is an online home décor shop based in Sheffield. We offer a focused collection of vases, cushions, throws, lighting and dining pieces in natural, easy-to-match tones.",
      "Every product page lists materials, sizes and care details, and our delivery and returns policies are written in plain English, so you know what to expect before you order.",
    ],
    cta: { label: "Read our story", href: "/about" },
  },
};
