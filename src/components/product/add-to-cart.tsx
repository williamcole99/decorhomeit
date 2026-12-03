"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/data/types";
import { siteConfig } from "@/config/site";
import { addToCart, CART_MAX_QTY } from "@/lib/cart-store";
import { trackEvent } from "@/lib/meta-pixel";
import { buttonClasses } from "@/components/ui/button";
import { CheckIcon, MinusIcon, PlusIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

function track(product: Product, quantity: number) {
  trackEvent("AddToCart", {
    content_ids: [product.id],
    content_name: product.name,
    content_type: "product",
    value: product.price * quantity,
    currency: siteConfig.currency,
  });
}

/** Compact button used on product cards. */
export function QuickAddButton({ product }: { product: Product }) {
  const [added, setAdded] = useState(false);

  if (!product.inStock) {
    return (
      <button type="button" disabled className={buttonClasses("secondary", "sm", "w-full")}>
        Sold out
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        addToCart(product.id, 1);
        track(product, 1);
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1800);
      }}
      className={buttonClasses("secondary", "sm", "w-full")}
      aria-label={`Add ${product.name} to cart`}
    >
      {added ? (
        <>
          <CheckIcon className="h-4 w-4" /> Added
        </>
      ) : (
        "Add to cart"
      )}
    </button>
  );
}

/** Quantity selector and add-to-cart button for the product page. */
export function AddToCartForm({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product.inStock) {
    return (
      <button type="button" disabled className={buttonClasses("primary", "lg", "w-full")}>
        Sold out
      </button>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="inline-flex h-12 items-center justify-between rounded-full border border-sand bg-white px-2 sm:w-36">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-linen disabled:opacity-40"
            disabled={quantity <= 1}
            aria-label="Decrease quantity"
          >
            <MinusIcon className="h-4 w-4" />
          </button>
          <span className="w-8 text-center text-sm font-semibold" aria-live="polite" aria-label={`Quantity ${quantity}`}>
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(CART_MAX_QTY, q + 1))}
            className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-linen disabled:opacity-40"
            disabled={quantity >= CART_MAX_QTY}
            aria-label="Increase quantity"
          >
            <PlusIcon className="h-4 w-4" />
          </button>
        </div>
        <button
          type="button"
          onClick={() => {
            addToCart(product.id, quantity);
            track(product, quantity);
            setAdded(true);
          }}
          className={buttonClasses("primary", "lg", "h-12 flex-1")}
        >
          Add to cart
        </button>
      </div>

      <div
        role="status"
        className={cn(
          "flex items-center justify-between gap-3 rounded-xl bg-sage/10 px-4 py-3 text-sm text-ink",
          !added && "hidden",
        )}
      >
        <span className="flex items-center gap-2">
          <CheckIcon className="h-4 w-4 text-sage" /> Added to your cart.
        </span>
        <Link href="/cart" className="font-semibold text-clay underline underline-offset-2">
          View cart
        </Link>
      </div>
    </div>
  );
}
