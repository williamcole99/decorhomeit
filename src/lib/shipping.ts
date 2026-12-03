import { siteConfig, type ShippingMethod } from "@/config/site";
import { formatPrice, formatPriceShort } from "./utils";

export const shippingMethods = siteConfig.shipping.methods;
export const standardShipping = shippingMethods[0];

/** Cost of a delivery method for a given order subtotal. */
export function shippingCost(method: ShippingMethod, subtotal: number) {
  return method.freeOver !== undefined && subtotal >= method.freeOver ? 0 : method.price;
}

/** e.g. "£3.95 (free on orders over £50)" */
export function describeCost(method: ShippingMethod) {
  const base = formatPrice(method.price);
  return method.freeOver !== undefined ? `${base} (free on orders over ${formatPriceShort(method.freeOver)})` : base;
}

/** e.g. "3–5 working days" */
export function describeDeliveryTime(method: ShippingMethod) {
  return method.minDays === method.maxDays
    ? `${method.minDays} working day${method.minDays === 1 ? "" : "s"}`
    : `${method.minDays}–${method.maxDays} working days`;
}

/** Threshold for free standard delivery, if any. */
export const freeDeliveryOver = standardShipping.freeOver;
