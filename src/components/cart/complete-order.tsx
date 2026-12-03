"use client";

import { useEffect } from "react";
import { siteConfig } from "@/config/site";
import { CHECKOUT_PENDING_KEY, clearCart } from "@/lib/cart-store";
import { trackEvent } from "@/lib/meta-pixel";

/** Clears the cart and reports a Purchase only when arriving from a real checkout. */
export function CompleteOrder() {
  useEffect(() => {
    const pending = sessionStorage.getItem(CHECKOUT_PENDING_KEY);
    if (!pending) return;
    sessionStorage.removeItem(CHECKOUT_PENDING_KEY);
    clearCart();
    try {
      const { value, ids, numItems } = JSON.parse(pending) as { value: number; ids: string[]; numItems: number };
      trackEvent("Purchase", {
        value,
        currency: siteConfig.currency,
        content_ids: ids,
        content_type: "product",
        num_items: numItems,
      });
    } catch {
      // ignore malformed data
    }
  }, []);
  return null;
}
