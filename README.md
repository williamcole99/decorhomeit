# DecorHomeIt: decorhomeit.com

A simple, responsive home décor store built with Next.js, designed to meet
Meta (Facebook & Instagram) advertising and commerce review requirements.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run check:placeholders   # lists any [placeholder] text or missing images
```

## Where to edit things

| What | File |
| --- | --- |
| Business name, address, email, phone, shipping, returns, payments | `src/config/site.ts` |
| Products (names, prices, descriptions, dimensions, stock) | `src/data/products.ts` |
| Categories | `src/data/categories.ts` |
| Homepage text and images | `src/data/home.ts` |
| Colors and fonts | `src/app/globals.css`, `src/app/layout.tsx` |
| Policy wording | `src/app/policies/*/page.tsx` |
| About page story | `src/app/about/page.tsx` |

**Images:** product, category and homepage photos live in `public/images/`.
To change one, replace the file (or add a new one) and update its `src`, for example:

```ts
{ alt: "White ribbed ceramic vase", format: "square", src: "/images/ribbed-ceramic-vase.jpg" }
```

Recommended formats: Landscape 3:2 (hero, banner), Portrait 4:5 (categories), Square 1:1 (products).
Use photos at least 1000 px wide for sharp results.

## Deploy

The site needs a Node.js host (version 20.9 or newer). It can't be exported as plain static files, because it uses a checkout API route and image optimisation.

**Vercel (simplest):**
1. Create a new project and upload/import this folder (framework is detected as Next.js automatically).
2. Add the environment variables from `.env.example` under Project Settings → Environment Variables (all are optional).
3. Deploy, then add `decorhomeit.com` under Project Settings → Domains and follow the DNS instructions.

**Any other Node.js host (e.g. Hostinger Node.js hosting, Netlify, Render, a VPS):**
```bash
npm install
npm run build
npm start          # serves on port 3000 (set PORT to change it)
```

After deploying on the real domain:
- Verify the domain in Meta Business Settings → Brand safety → Domains (meta-tag method → `NEXT_PUBLIC_META_DOMAIN_VERIFICATION`).
- Add the product feed `https://decorhomeit.com/meta-catalog.csv` in Meta Commerce Manager.

## Optional integrations (`.env.local`, see `.env.example`)

- `NEXT_PUBLIC_META_DOMAIN_VERIFICATION`: adds Meta's domain verification meta-tag.
- `NEXT_PUBLIC_META_PIXEL_ID`: Meta Pixel (PageView, ViewContent, AddToCart,
  InitiateCheckout, Purchase). It loads only after the visitor accepts the cookie notice.
- `STRIPE_SECRET_KEY`: turns on online payment via Stripe Checkout. Delivery options and
  prices are sent from `src/config/site.ts`, so nothing else needs setting up in Stripe.
  Without a key, the cart asks customers to contact you by email.

The product feed for Meta Commerce Manager is at `/meta-catalog.csv`.

## Meta readiness checklist

Already built into the site:

- [x] Clear brand identity: logo, consistent name and domain on every page
- [x] About, Contact and FAQ pages
- [x] Privacy Policy, including the Meta Pixel and cookie disclosure and opt-out links that Meta's Business Tools Terms require
- [x] Terms & Conditions, Shipping & Delivery Policy, Return & Refund Policy, all linked in the footer and at checkout
- [x] Business name, address, email and phone shown in the footer, contact, about and policy pages (from one config file, so they stay consistent)
- [x] Clear product pages: price, currency, stock, materials, dimensions, what's included and what isn't
- [x] Transparent cart: subtotal, delivery cost, total, free-delivery threshold, agreement to policies, step-by-step "how ordering works"
- [x] No fake reviews, countdown timers, fake scarcity, fake discounts or pop-ups that block navigation
- [x] Cookie notice that never blocks the page; the Pixel loads only after consent
- [x] Meta domain verification tag support, sitemap, robots.txt, structured product data, product feed

You still need to do:

- [ ] Add your Stripe secret key so customers can pay online (Meta expects a working checkout)
- [ ] Create the support@decorhomeit.com mailbox
- [ ] If you trade as a limited company, set `legalName` (e.g. "DecorHomeIt Ltd") and `registrationNumber`; add `vatNumber` if VAT registered
- [ ] Check each product's materials, sizes and "what's included" against the real items
- [ ] Use the same business name and address in your Meta Business account
- [ ] Deploy on decorhomeit.com with HTTPS, then verify the domain in Meta Business Settings
- [ ] Add your Facebook/Instagram links in `siteConfig.social`

Meta makes the final decision on every review; this site is built to remove
the common reasons for rejection, but approval is not guaranteed.
