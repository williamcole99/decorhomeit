import type { Product } from "./types";

/**
 * PRODUCT CATALOGUE
 * ------------------------------------------------------------------
 * Prices are in GBP and include VAT where applicable.
 * Check every material, size and "what's included" line against the
 * actual item before launch. Meta requires product information and
 * pricing to match what customers receive.
 */
export const products: Product[] = [
  // ── Vases & Accents ─────────────────────────────────────────────
  {
    id: "DHI-VA-001",
    slug: "ribbed-ceramic-vase",
    name: "Ribbed Ceramic Vase",
    categorySlug: "vases-and-accents",
    price: 32,
    shortDescription: "A white ceramic vase with deep vertical ribbing and a soft matte glaze.",
    description: [
      "This ceramic vase has deep vertical ribs, a rounded body and a flared neck, finished in a soft matte white glaze. Its sculptural shape looks good on a console table, mantelpiece or bookshelf.",
      "Display it on its own or with dried stems. Because each vase is glazed individually, small variations in colour and texture are normal.",
    ],
    details: [
      { label: "Material", value: "Ceramic, matte glaze" },
      { label: "Dimensions", value: "Approx. 25 cm H × 18 cm W" },
      { label: "Colour", value: "White" },
      { label: "Care", value: "Wipe clean with a damp cloth" },
    ],
    inStock: true,
    images: [{ alt: "White ribbed ceramic vase", format: "square", src: "/images/ribbed-ceramic-vase.jpg" }],
  },
  {
    id: "DHI-VA-002",
    slug: "stone-look-decorative-bowl",
    name: "Stone-Look Decorative Bowl",
    categorySlug: "vases-and-accents",
    price: 38,
    shortDescription: "A wide, shallow bowl with a natural travertine-style finish.",
    description: [
      "This wide, shallow decorative bowl has a natural travertine-style finish in warm cream with golden veining. Use it as a centrepiece on a coffee or dining table, or as a catch-all for keys and small objects.",
      "It is decorative only and not intended for food. The pattern varies from bowl to bowl.",
    ],
    details: [
      { label: "Finish", value: "Travertine-style stone finish" },
      { label: "Dimensions", value: "Approx. 30 cm diameter × 8 cm H" },
      { label: "Colour", value: "Cream with natural veining" },
      { label: "Care", value: "Dust with a dry cloth. Not food safe." },
    ],
    inStock: true,
    featured: true,
    images: [{ alt: "Stone-look decorative bowl", format: "square", src: "/images/stone-decorative-bowl.jpg" }],
  },

  // ── Cushions & Throws ───────────────────────────────────────────
  {
    id: "DHI-CT-001",
    slug: "linen-blend-cushion-cover",
    name: "Linen Blend Cushion Cover, 45 × 45 cm",
    categorySlug: "cushions-and-throws",
    price: 24,
    shortDescription: "A natural linen-blend cushion cover with a flanged edge. Inner pad not included.",
    description: [
      "This cushion cover is made from a soft linen blend in a natural oatmeal colour, with a flanged edge for a relaxed, tailored look. A hidden zip keeps the front clean.",
      "Please note: this listing is for one cover only. The cushion pad (inner) is not included.",
    ],
    details: [
      { label: "Material", value: "Linen blend" },
      { label: "Size", value: "45 × 45 cm (fits a 45 × 45 cm pad)" },
      { label: "Closure", value: "Hidden zip" },
      { label: "Includes", value: "1 cover (pad not included)" },
      { label: "Care", value: "Machine wash at 30°C, gentle cycle. Line dry." },
    ],
    inStock: true,
    images: [{ alt: "Beige linen cushion covers", format: "square", src: "/images/linen-cushion-cover.jpg" }],
  },
  {
    id: "DHI-CT-002",
    slug: "chunky-knit-throw-blanket",
    name: "Chunky Knit Throw",
    categorySlug: "cushions-and-throws",
    price: 65,
    shortDescription: "A soft, chunky hand-knit-style throw in cream for sofas, chairs and beds.",
    description: [
      "This throw has an oversized chunky knit in a soft cream yarn. Drape it over a sofa or armchair, or fold it across the end of a bed for extra warmth and texture.",
      "The knit has open loops, so keep it away from pets with sharp claws.",
    ],
    details: [
      { label: "Material", value: "Polyester chenille yarn" },
      { label: "Size", value: "Approx. 127 × 152 cm" },
      { label: "Colour", value: "Cream" },
      { label: "Care", value: "Hand wash cold. Lay flat to dry." },
    ],
    inStock: true,
    featured: true,
    images: [{ alt: "Cream chunky knit throw on a chair", format: "square", src: "/images/chunky-knit-throw.jpg" }],
  },

  // ── Lighting & Lanterns ─────────────────────────────────────────
  {
    id: "DHI-LT-001",
    slug: "ceramic-table-lamp-linen-shade",
    name: "Rustic Ceramic Table Lamp with Linen Shade",
    categorySlug: "lighting",
    price: 75,
    shortDescription: "A rounded ceramic lamp with a weathered white glaze and a linen shade. Bulb not included.",
    description: [
      "This table lamp has a rounded ceramic base with a weathered, rustic white glaze and a natural linen shade. It gives soft, diffused light on a side table, console or bedside table.",
      "Supplied with a UK plug and an inline on/off switch. Uses one E27 bulb (not included).",
    ],
    details: [
      { label: "Material", value: "Ceramic base, linen shade" },
      { label: "Dimensions", value: "Approx. 55 cm H, shade 35 cm diameter" },
      { label: "Bulb", value: "1 × E27, max 40W (not included)" },
      { label: "Plug & switch", value: "UK plug, inline cord switch" },
      { label: "Care", value: "Dust with a dry cloth. Unplug before cleaning." },
    ],
    inStock: true,
    images: [{ alt: "Ceramic table lamp with linen shade", format: "square", src: "/images/ceramic-table-lamp.png" }],
  },
  {
    id: "DHI-LT-002",
    slug: "moroccan-style-lantern-wooden-stand",
    name: "Moroccan-Style Lantern on Wooden Stand",
    categorySlug: "lighting",
    price: 45,
    shortDescription: "A metal lantern with amber glass that hangs from a curved wooden stand.",
    description: [
      "This Moroccan-style lantern has a cut-out metal frame and amber glass panels that cast a warm, patterned glow. It hangs from a curved wooden stand, so it can sit on a sideboard, dining table or shelf.",
      "Use it with a tealight or an LED tealight (not included). Never leave a lit candle unattended.",
    ],
    details: [
      { label: "Material", value: "Metal, amber glass, wooden stand" },
      { label: "Dimensions", value: "Stand approx. 40 cm H; lantern approx. 15 cm H" },
      { label: "Fits", value: "Standard tealight or LED tealight" },
      { label: "Includes", value: "Lantern and stand (candle not included)" },
      { label: "Care", value: "Wipe with a soft, dry cloth" },
    ],
    inStock: true,
    featured: true,
    images: [{ alt: "Moroccan lantern on a wooden stand", format: "square", src: "/images/moroccan-lantern.webp" }],
  },

  // ── Kitchen & Dining ────────────────────────────────────────────
  {
    id: "DHI-KD-001",
    slug: "acacia-wood-serving-boards-set-of-3",
    name: "Acacia Wood Serving Boards, Set of 3",
    categorySlug: "kitchen-and-dining",
    price: 42,
    shortDescription: "Three acacia wood boards in different shapes for serving and sharing.",
    description: [
      "A set of three acacia wood serving boards: one round board and two rectangular boards with handles, in different sizes. Use them for cheese, bread and nibbles, or layer them together on a table.",
      "The wood grain differs from board to board, so no two sets are exactly alike. Food, bowls and glasses shown in the photo are not included.",
    ],
    details: [
      { label: "Material", value: "Acacia wood" },
      { label: "Includes", value: "3 boards (1 round, 2 rectangular with handles)" },
      { label: "Sizes", value: "Approx. 30 cm round; 40 × 20 cm and 35 × 18 cm rectangular" },
      { label: "Care", value: "Hand wash and dry straight away. Oil occasionally." },
    ],
    inStock: true,
    images: [{ alt: "Acacia wood serving boards with food", format: "square", src: "/images/acacia-serving-boards.webp" }],
  },
  {
    id: "DHI-KD-002",
    slug: "reactive-glaze-stoneware-plates-set-of-4",
    name: "Reactive Glaze Stoneware Plates, Set of 4",
    categorySlug: "kitchen-and-dining",
    price: 48,
    shortDescription: "Four stoneware plates with a glossy reactive glaze in assorted colours.",
    description: [
      "A set of four stoneware dinner plates with a glossy reactive glaze in assorted pink, purple, blue and green tones. Each plate has a contrasting rim, and no two glazes are exactly the same.",
      "Colours are assorted, so your set may differ slightly from the photo.",
    ],
    details: [
      { label: "Material", value: "Stoneware, reactive glaze" },
      { label: "Dimensions", value: "Approx. 27 cm diameter" },
      { label: "Includes", value: "4 plates in assorted colours" },
      { label: "Care", value: "Dishwasher and microwave safe" },
    ],
    inStock: true,
    featured: true,
    images: [{ alt: "Reactive glaze stoneware plates", format: "square", src: "/images/reactive-glaze-plates.jpg" }],
  },
];
