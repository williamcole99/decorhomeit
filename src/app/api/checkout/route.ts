import { siteConfig } from "@/config/site";
import { getProductById } from "@/lib/catalog";
import { shippingCost, shippingMethods } from "@/lib/shipping";

/**
 * Creates a Stripe Checkout session from the cart.
 *
 * Set STRIPE_SECRET_KEY to turn on online payments. Delivery options and
 * prices come from siteConfig.shipping, so they always match the website.
 * Without a key, this returns 503 and the cart asks customers to email you.
 *
 * Prices always come from the server-side catalog, never from the browser.
 */
type CheckoutBody = { items?: Array<{ id?: unknown; quantity?: unknown }> };

export async function POST(request: Request) {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    return Response.json({ error: "checkout_not_configured" }, { status: 503 });
  }

  let body: CheckoutBody;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid_request" }, { status: 400 });
  }

  const rawItems = Array.isArray(body.items) ? body.items : [];
  const items = rawItems.map((item) => ({
    product: typeof item.id === "string" ? getProductById(item.id) : undefined,
    quantity: Number(item.quantity),
  }));

  const valid =
    items.length > 0 &&
    items.length <= 50 &&
    items.every(
      (i) => i.product && i.product.inStock && Number.isInteger(i.quantity) && i.quantity >= 1 && i.quantity <= 20,
    );
  if (!valid) {
    return Response.json({ error: "invalid_cart" }, { status: 400 });
  }

  const origin = process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin;
  const params = new URLSearchParams({
    mode: "payment",
    success_url: `${origin}/checkout/success`,
    cancel_url: `${origin}/cart`,
    billing_address_collection: "auto",
  });

  items.forEach(({ product, quantity }, i) => {
    params.append(`line_items[${i}][quantity]`, String(quantity));
    params.append(`line_items[${i}][price_data][currency]`, siteConfig.currency.toLowerCase());
    params.append(`line_items[${i}][price_data][unit_amount]`, String(Math.round(product!.price * 100)));
    params.append(`line_items[${i}][price_data][product_data][name]`, product!.name);
    params.append(`line_items[${i}][price_data][product_data][metadata][sku]`, product!.id);
  });

  siteConfig.shipping.countryCodes.forEach((code, i) => {
    params.append(`shipping_address_collection[allowed_countries][${i}]`, code);
  });

  const subtotal = items.reduce((sum, { product, quantity }) => sum + product!.price * quantity, 0);
  shippingMethods.forEach((method, i) => {
    const amount = shippingCost(method, subtotal);
    const key = `shipping_options[${i}][shipping_rate_data]`;
    params.append(`${key}[type]`, "fixed_amount");
    params.append(`${key}[display_name]`, amount === 0 ? `${method.name} (free)` : method.name);
    params.append(`${key}[fixed_amount][amount]`, String(Math.round(amount * 100)));
    params.append(`${key}[fixed_amount][currency]`, siteConfig.currency.toLowerCase());
    params.append(`${key}[delivery_estimate][minimum][unit]`, "business_day");
    params.append(`${key}[delivery_estimate][minimum][value]`, String(method.minDays));
    params.append(`${key}[delivery_estimate][maximum][unit]`, "business_day");
    params.append(`${key}[delivery_estimate][maximum][value]`, String(method.maxDays));
  });

  const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params,
  });

  const session = (await res.json()) as { url?: string; error?: { message?: string } };
  if (!res.ok || !session.url) {
    console.error("Stripe checkout error:", session.error?.message ?? res.status);
    return Response.json({ error: "checkout_failed" }, { status: 502 });
  }

  return Response.json({ url: session.url });
}
