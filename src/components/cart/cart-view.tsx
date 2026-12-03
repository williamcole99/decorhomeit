"use client";

import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { getProductById } from "@/lib/catalog";
import {
  CART_MAX_QTY,
  CHECKOUT_PENDING_KEY,
  removeFromCart,
  updateQuantity,
  useCart,
  useHydrated,
} from "@/lib/cart-store";
import { trackEvent } from "@/lib/meta-pixel";
import {
  describeDeliveryTime,
  freeDeliveryOver,
  shippingCost,
  shippingMethods,
  standardShipping,
} from "@/lib/shipping";
import { formatPrice, isPlaceholder } from "@/lib/utils";
import { buttonClasses } from "@/components/ui/button";
import { SiteImage } from "@/components/ui/site-image";
import { LockIcon, MinusIcon, PlusIcon } from "@/components/ui/icons";

type Status = "idle" | "loading" | "unavailable" | "error";

export function CartView() {
  const hydrated = useHydrated();
  const cart = useCart();
  const [agreed, setAgreed] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  const items = cart
    .map((line) => ({ ...line, product: getProductById(line.id) }))
    .filter((l): l is typeof l & { product: NonNullable<typeof l.product> } => Boolean(l.product));
  const subtotal = items.reduce((sum, l) => sum + l.product.price * l.quantity, 0);
  const itemCount = items.reduce((sum, l) => sum + l.quantity, 0);
  const hasUnavailable = items.some((l) => !l.product.inStock);
  const delivery = shippingCost(standardShipping, subtotal);
  const toFreeDelivery = freeDeliveryOver !== undefined ? Math.max(0, freeDeliveryOver - subtotal) : 0;

  if (!hydrated) {
    return <div className="h-64 animate-pulse rounded-3xl bg-linen" aria-label="Loading cart" />;
  }

  if (items.length === 0) {
    return (
      <div className="rounded-3xl bg-linen px-6 py-16 text-center">
        <h2 className="font-serif text-2xl text-ink">Your cart is empty</h2>
        <p className="mt-2 text-stone">Browse the collection and add something you love.</p>
        <Link href="/shop" className={buttonClasses("primary", "lg", "mt-8")}>
          Continue shopping
        </Link>
      </div>
    );
  }

  async function checkout() {
    setStatus("loading");
    trackEvent("InitiateCheckout", {
      content_ids: items.map((l) => l.product.id),
      num_items: itemCount,
      value: subtotal,
      currency: siteConfig.currency,
    });
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: items.map((l) => ({ id: l.id, quantity: l.quantity })) }),
      });
      if (res.status === 503) return setStatus("unavailable");
      const data = (await res.json()) as { url?: string };
      if (!res.ok || !data.url) return setStatus("error");
      sessionStorage.setItem(
        CHECKOUT_PENDING_KEY,
        JSON.stringify({ value: subtotal, ids: items.map((l) => l.product.id), numItems: itemCount }),
      );
      window.location.assign(data.url);
    } catch {
      setStatus("error");
    }
  }

  const email = siteConfig.business.email;

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Line items */}
      <section aria-label="Cart items" className="lg:col-span-7">
        <ul className="divide-y divide-sand border-y border-sand">
          {items.map(({ product, quantity }) => (
            <li key={product.id} className="flex gap-4 py-6 sm:gap-6">
              <Link href={`/products/${product.slug}`} className="w-24 shrink-0 sm:w-32">
                <SiteImage image={product.images[0]} compact sizes="128px" />
              </Link>
              <div className="flex flex-1 flex-col">
                <div className="flex justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-ink">
                      <Link href={`/products/${product.slug}`} className="hover:text-clay">
                        {product.name}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm text-stone">
                      {formatPrice(product.price)} each · SKU {product.id}
                    </p>
                    {!product.inStock && <p className="mt-1 text-sm font-semibold text-clay">Sold out. Please remove.</p>}
                  </div>
                  <p className="font-semibold text-ink">{formatPrice(product.price * quantity)}</p>
                </div>
                <div className="mt-auto flex items-center justify-between pt-4">
                  <div className="inline-flex h-10 items-center rounded-full border border-sand bg-white px-1">
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-linen"
                      aria-label={`Decrease quantity of ${product.name}`}
                    >
                      <MinusIcon className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      disabled={quantity >= CART_MAX_QTY}
                      className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-linen disabled:opacity-40"
                      aria-label={`Increase quantity of ${product.name}`}
                    >
                      <PlusIcon className="h-4 w-4" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(product.id)}
                    className="text-sm text-stone underline underline-offset-2 hover:text-clay"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <Link href="/shop" className="mt-6 inline-block text-sm font-semibold text-clay hover:underline">
          ← Continue shopping
        </Link>
      </section>

      {/* Summary */}
      <aside className="lg:col-span-5">
        <div className="rounded-3xl border border-sand bg-white p-6 sm:p-8">
          <h2 className="font-serif text-2xl text-ink">Order summary</h2>
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-stone">
                Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})
              </dt>
              <dd className="font-semibold text-ink">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-stone">{standardShipping.name}</dt>
              <dd className="text-right text-ink">{delivery === 0 ? "Free" : formatPrice(delivery)}</dd>
            </div>
            <div className="flex justify-between border-t border-sand pt-4 text-base">
              <dt className="font-semibold text-ink">Total</dt>
              <dd className="font-semibold text-ink">{formatPrice(subtotal + delivery)}</dd>
            </div>
          </dl>
          {toFreeDelivery > 0 && (
            <p className="mt-4 rounded-xl bg-sage/10 px-4 py-3 text-sm text-ink">
              Add {formatPrice(toFreeDelivery)} more for free standard delivery.
            </p>
          )}
          <p className="mt-3 text-xs leading-relaxed text-stone">
            Prices in GBP, including VAT where applicable. You can choose{" "}
            {shippingMethods
              .slice(1)
              .map((m) => `${m.name.toLowerCase()} (${formatPrice(m.price)}, ${describeDeliveryTime(m)})`)
              .join(", ")}{" "}
            at checkout, and you will see the final total before you confirm payment.
          </p>

          <label className="mt-6 flex items-start gap-3 text-sm text-ink">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-clay"
            />
            <span>
              I have read and agree to the{" "}
              <Link href="/policies/terms" className="font-semibold text-clay underline">
                Terms & Conditions
              </Link>
              ,{" "}
              <Link href="/policies/shipping" className="font-semibold text-clay underline">
                Shipping &amp; Delivery Policy
              </Link>{" "}
              and{" "}
              <Link href="/policies/returns" className="font-semibold text-clay underline">
                Return & Refund Policy
              </Link>
              .
            </span>
          </label>

          <button
            type="button"
            onClick={checkout}
            disabled={!agreed || status === "loading" || hasUnavailable}
            className={buttonClasses("primary", "lg", "mt-6 w-full")}
          >
            <LockIcon className="h-4 w-4" />
            {status === "loading" ? "Redirecting to secure checkout…" : "Proceed to secure checkout"}
          </button>

          {status === "unavailable" && (
            <p role="alert" className="mt-4 rounded-xl bg-linen p-4 text-sm text-ink">
              Online checkout is not available right now. To place your order, please contact us at{" "}
              {isPlaceholder(email) ? (
                email
              ) : (
                <a href={`mailto:${email}`} className="font-semibold text-clay underline">
                  {email}
                </a>
              )}
              .
            </p>
          )}
          {status === "error" && (
            <p role="alert" className="mt-4 rounded-xl bg-linen p-4 text-sm text-ink">
              Something went wrong starting checkout. Please try again, or{" "}
              <Link href="/contact" className="font-semibold text-clay underline">
                contact us
              </Link>
              .
            </p>
          )}

          <p className="mt-5 text-xs leading-relaxed text-stone">
            Payment is processed securely by {siteConfig.payments.provider}. We never see or store your full card
            number. Accepted: {siteConfig.payments.methods}.
          </p>
        </div>

        <div className="mt-6 rounded-3xl bg-linen p-6 sm:p-8">
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-ink">How ordering works</h2>
          <ol className="mt-4 space-y-3 text-sm leading-relaxed text-stone">
            <li>
              <strong className="text-ink">1. Review your cart.</strong> Check items, quantities and prices above.
            </li>
            <li>
              <strong className="text-ink">2. Secure checkout.</strong> Enter your delivery address, choose a
              delivery option and see your full total before paying.
            </li>
            <li>
              <strong className="text-ink">3. Confirmation.</strong> You receive an order confirmation by email.
            </li>
            <li>
              <strong className="text-ink">4. Shipping.</strong> We dispatch your order within{" "}
              {siteConfig.shipping.processingTime} and email you tracking details when it ships.
            </li>
          </ol>
        </div>
      </aside>
    </div>
  );
}
