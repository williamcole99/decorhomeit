/**
 * SITE & BUSINESS CONFIGURATION
 * ------------------------------------------------------------------
 * This is the single place to edit your business details.
 * Every value is reused across the header, footer, contact page,
 * About page, cart, checkout and all policy pages, so your information
 * stays consistent everywhere (Meta reviewers check for this).
 */

export type ShippingMethod = {
  id: string;
  name: string;
  /** Price in the store currency. */
  price: number;
  /** Free when the order subtotal reaches this amount (optional). */
  freeOver?: number;
  /** Delivery estimate in working days, after dispatch. */
  minDays: number;
  maxDays: number;
};

const FREE_DELIVERY_OVER = 50;
const RETURN_DAYS = 30;

/** Delivery options shown in the cart, policies and checkout. The first one is the default. */
const SHIPPING_METHODS: ShippingMethod[] = [
  {
    id: "standard",
    name: "Standard Delivery",
    price: 3.95,
    freeOver: FREE_DELIVERY_OVER,
    minDays: 3,
    maxDays: 5,
  },
  {
    id: "express",
    name: "Express Delivery",
    price: 6.95,
    minDays: 1,
    maxDays: 2,
  },
];

export const siteConfig = {
  name: "DecorHomeIt",
  domain: "decorhomeit.com",
  url: "https://decorhomeit.com",
  tagline: "Home décor for everyday living",
  description:
    "DecorHomeIt is an online home décor shop based in Sheffield, UK, offering vases, cushions, throws, lighting, and kitchen and dining pieces for everyday living.",

  /** Currency and number/date formatting used across the site and at checkout. */
  currency: "GBP",
  locale: "en-GB",

  /** Short message shown in the bar above the header. Leave text empty ("") to hide it. */
  announcement: {
    text: `Free UK standard delivery on orders over £${FREE_DELIVERY_OVER} · ${RETURN_DAYS}-day returns`,
    href: "/policies/shipping",
  },

  /** Your business identity. Must match your Meta Business account. */
  business: {
    /** If you trade as a limited company, use its registered name, e.g. "DecorHomeIt Ltd". */
    legalName: "DecorHomeIt",
    /** Companies House number, if you are a limited company. Hidden when empty. */
    registrationNumber: "",
    /** VAT number, if VAT registered. Hidden when empty. */
    vatNumber: "",
    address: {
      line1: "42 Kendell Street",
      city: "Sheffield",
      region: "",
      postalCode: "S2 1WJ",
      country: "United Kingdom",
      countryCode: "GB",
    },
    email: "support@decorhomeit.com",
    phone: "070 5259 7518",
    hours: "Monday to Friday, 9am–5pm (UK time)",
    responseTime: "1–2 working days",
  },

  /** Social profile URLs. Leave empty to hide. Linking your Facebook/Instagram helps reviewers connect the site to your Page. */
  social: {
    facebook: "",
    instagram: "",
    pinterest: "",
  },

  payments: {
    provider: "Stripe",
    methods: "Visa, Mastercard, American Express, Apple Pay and Google Pay",
  },

  shipping: {
    /** Two-letter country codes you deliver to (used by the checkout). */
    countryCodes: ["GB"],
    regions: "the United Kingdom (England, Scotland, Wales and Northern Ireland)",
    processingTime: "1–2 working days",
    methods: SHIPPING_METHODS,
    carriers: "Royal Mail and DPD",
    internationalNote: "We do not currently deliver outside the United Kingdom.",
  },

  returns: {
    windowDays: RETURN_DAYS,
    condition: "unused, in their original condition and packaging",
    /** Items that can't be returned. Leave empty if there are none. */
    nonReturnable: "",
    returnShippingPaidBy:
      "If you change your mind, you pay the cost of sending the item back. If an item is faulty, damaged or incorrect, we cover the return postage.",
    refundProcessingTime: "14 days",
    damagedReportDays: 7,
  },

  legal: {
    lastUpdated: "3 December 2026",
    governingLaw: "England and Wales",
    minimumAge: "18",
  },
};

export type SiteConfig = typeof siteConfig;
