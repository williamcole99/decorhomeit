import type { Category } from "./types";

export const categories: Category[] = [
  {
    slug: "vases-and-accents",
    name: "Vases & Accents",
    description: "Ceramic vases and decorative bowls to finish shelves, tables and mantelpieces.",
    image: { alt: "White ribbed ceramic vase", format: "portrait", src: "/images/ribbed-ceramic-vase.jpg" },
  },
  {
    slug: "cushions-and-throws",
    name: "Cushions & Throws",
    description: "Cushion covers and throws in calm, easy-to-pair tones for sofas and beds.",
    image: { alt: "Beige linen cushions on a wooden floor", format: "portrait", src: "/images/linen-cushion-cover.jpg" },
  },
  {
    slug: "lighting",
    name: "Lighting & Lanterns",
    description: "Table lamps and lanterns that add warm, soft light to any room.",
    image: { alt: "Ceramic table lamp with linen shade", format: "portrait", src: "/images/ceramic-table-lamp.png" },
  },
  {
    slug: "kitchen-and-dining",
    name: "Kitchen & Dining",
    description: "Serving boards and stoneware plates for everyday meals and hosting.",
    image: { alt: "Dining table laid for a meal", format: "portrait", src: "/images/dining-table-setting.jpg" },
  },
];
