import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { getAllProducts, getCategoryBySlug, getProductBySlug, getRelatedProducts } from "@/lib/catalog";
import { absoluteUrl } from "@/lib/utils";
import type { Product } from "@/data/types";
import { Breadcrumbs, Container, SectionHeading } from "@/components/ui/layout";
import { ChatIcon, ReturnIcon, TruckIcon } from "@/components/ui/icons";
import { describeCost, describeDeliveryTime, standardShipping } from "@/lib/shipping";
import { ProductGallery } from "@/components/product/product-gallery";
import { AddToCartForm } from "@/components/product/add-to-cart";
import { Price } from "@/components/product/price";
import { ProductGrid } from "@/components/product/product-card";
import { TrackViewContent } from "@/components/product/track-view-content";

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.shortDescription,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { title: product.name, description: product.shortDescription, url: `/products/${product.slug}` },
  };
}

function ProductJsonLd({ product }: { product: Product }) {
  const images = product.images.filter((i) => i.src).map((i) => absoluteUrl(i.src));
  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.id,
    description: product.description.join(" "),
    brand: { "@type": "Brand", name: siteConfig.name },
    ...(images.length > 0 && { image: images }),
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/products/${product.slug}`),
      price: product.price.toFixed(2),
      priceCurrency: siteConfig.currency,
      availability: product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

function InfoAccordion({ title, children, defaultOpen }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  return (
    <details className="group border-b border-sand py-5" open={defaultOpen}>
      <summary className="flex cursor-pointer list-none items-center justify-between text-base font-semibold text-ink [&::-webkit-details-marker]:hidden">
        {title}
        <span className="text-xl leading-none text-stone transition-transform group-open:rotate-45" aria-hidden="true">
          +
        </span>
      </summary>
      <div className="pt-4 text-sm leading-relaxed text-stone">{children}</div>
    </details>
  );
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategoryBySlug(product.categorySlug);
  const related = getRelatedProducts(product.slug, 4);
  const { shipping, returns, business } = siteConfig;

  return (
    <>
      <ProductJsonLd product={product} />
      <TrackViewContent product={product} />

      <Container className="py-8 sm:py-12">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/shop" },
            ...(category ? [{ label: category.name, href: `/collections/${category.slug}` }] : []),
            { label: product.name },
          ]}
        />

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <ProductGallery images={product.images} name={product.name} />

          <div className="lg:py-2">
            {category && (
              <Link
                href={`/collections/${category.slug}`}
                className="text-xs font-semibold uppercase tracking-[0.18em] text-clay hover:underline"
              >
                {category.name}
              </Link>
            )}
            <h1 className="mt-3 font-serif text-3xl font-medium leading-tight tracking-tight text-ink sm:text-4xl">
              {product.name}
            </h1>
            <Price price={product.price} compareAtPrice={product.compareAtPrice} className="mt-4 text-2xl" />
            <p className="mt-1 text-xs text-stone">
              Includes VAT where applicable. Delivery costs are shown in your cart before you pay.
            </p>

            <p className="mt-6 leading-relaxed text-stone">{product.shortDescription}</p>

            <p className="mt-6 flex items-center gap-2 text-sm font-medium">
              <span
                className={`h-2 w-2 rounded-full ${product.inStock ? "bg-sage" : "bg-stone"}`}
                aria-hidden="true"
              />
              {product.inStock ? `In stock. Dispatched within ${shipping.processingTime}.` : "Currently sold out"}
            </p>

            <div className="mt-6">
              <AddToCartForm product={product} />
            </div>

            <ul className="mt-8 space-y-3 rounded-2xl bg-linen p-5 text-sm">
              <li className="flex gap-3">
                <TruckIcon className="h-5 w-5 shrink-0 text-clay" />
                <span>
                  UK delivery: {describeCost(standardShipping)}, {describeDeliveryTime(standardShipping)}.{" "}
                  <Link href="/policies/shipping" className="font-semibold text-ink underline underline-offset-2">
                    Delivery details
                  </Link>
                </span>
              </li>
              <li className="flex gap-3">
                <ReturnIcon className="h-5 w-5 shrink-0 text-clay" />
                <span>
                  {returns.windowDays}-day returns on unused items.{" "}
                  <Link href="/policies/returns" className="font-semibold text-ink underline underline-offset-2">
                    Return policy
                  </Link>
                </span>
              </li>
              <li className="flex gap-3">
                <ChatIcon className="h-5 w-5 shrink-0 text-clay" />
                <span>
                  Questions about this item?{" "}
                  <Link href="/contact" className="font-semibold text-ink underline underline-offset-2">
                    Contact us
                  </Link>
                </span>
              </li>
            </ul>

            <div className="mt-6">
              <InfoAccordion title="Description" defaultOpen>
                {product.description.map((p) => (
                  <p key={p} className="mb-3 last:mb-0">
                    {p}
                  </p>
                ))}
              </InfoAccordion>
              <InfoAccordion title="Details & dimensions">
                <dl className="divide-y divide-sand">
                  {product.details.map((d) => (
                    <div key={d.label} className="grid grid-cols-3 gap-4 py-2">
                      <dt className="font-semibold text-ink">{d.label}</dt>
                      <dd className="col-span-2">{d.value}</dd>
                    </div>
                  ))}
                  <div className="grid grid-cols-3 gap-4 py-2">
                    <dt className="font-semibold text-ink">SKU</dt>
                    <dd className="col-span-2">{product.id}</dd>
                  </div>
                </dl>
              </InfoAccordion>
              <InfoAccordion title="Delivery">
                <p>
                  Orders are dispatched within {shipping.processingTime}. We currently deliver to {shipping.regions}.
                </p>
                <ul className="mt-3 space-y-1">
                  {shipping.methods.map((m) => (
                    <li key={m.id}>
                      <strong className="text-ink">{m.name}:</strong> {describeCost(m)}, {describeDeliveryTime(m)}
                    </li>
                  ))}
                </ul>
                <Link href="/policies/shipping" className="mt-3 inline-block font-semibold text-clay underline">
                  Read the full delivery policy
                </Link>
              </InfoAccordion>
              <InfoAccordion title="Returns & refunds">
                <p>
                  You can return items within {returns.windowDays} days of delivery if they are {returns.condition}.
                  Refunds go back to your original payment method within {returns.refundProcessingTime} of us
                  receiving the return. If your item arrives damaged or faulty, email us at {business.email} and
                  we&apos;ll put it right. Your statutory rights are not affected.
                </p>
                <Link href="/policies/returns" className="mt-3 inline-block font-semibold text-clay underline">
                  Read the full return & refund policy
                </Link>
              </InfoAccordion>
            </div>
          </div>
        </div>
      </Container>

      {related.length > 0 && (
        <section className="border-t border-sand bg-white py-16">
          <Container>
            <SectionHeading eyebrow="You may also like" title="Related products" />
            <ProductGrid products={related} />
          </Container>
        </section>
      )}
    </>
  );
}
