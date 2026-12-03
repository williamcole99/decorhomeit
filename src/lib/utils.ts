import { siteConfig } from "@/config/site";

const priceFormatter = new Intl.NumberFormat(siteConfig.locale, {
  style: "currency",
  currency: siteConfig.currency,
});

const shortPriceFormatter = new Intl.NumberFormat(siteConfig.locale, {
  style: "currency",
  currency: siteConfig.currency,
  minimumFractionDigits: 0,
});

/** e.g. "£32.00" */
export function formatPrice(amount: number) {
  return priceFormatter.format(amount);
}

/** e.g. "£50" for whole amounts, "£3.95" otherwise. */
export function formatPriceShort(amount: number) {
  return Number.isInteger(amount) ? shortPriceFormatter.format(amount) : priceFormatter.format(amount);
}

/** True for empty values and for [bracketed] placeholders. */
export function isPlaceholder(value?: string | null) {
  if (!value) return true;
  const v = value.trim();
  return v.startsWith("[") && v.endsWith("]");
}

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** Address as lines, skipping empty parts. */
export function formatAddress() {
  const a = siteConfig.business.address;
  return [a.line1, [a.city, a.region].filter(Boolean).join(", "), a.postalCode, a.country].filter(Boolean);
}

/** Phone number as a tel: link target. */
export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}
