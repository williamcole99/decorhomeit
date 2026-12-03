"use client";

import { useEffect } from "react";
import type { Product } from "@/data/types";
import { siteConfig } from "@/config/site";
import { trackEvent } from "@/lib/meta-pixel";

/** Sends a Meta Pixel ViewContent event (only if the Pixel is loaded). */
export function TrackViewContent({ product }: { product: Product }) {
  useEffect(() => {
    trackEvent("ViewContent", {
      content_ids: [product.id],
      content_name: product.name,
      content_type: "product",
      value: product.price,
      currency: siteConfig.currency,
    });
  }, [product.id, product.name, product.price]);
  return null;
}
