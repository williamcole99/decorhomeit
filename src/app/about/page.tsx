import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { getAllCategories } from "@/lib/catalog";
import { formatAddress } from "@/lib/utils";
import { Breadcrumbs, Container, PageHeader } from "@/components/ui/layout";
import { buttonClasses } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.name}, the Sheffield-based online home décor shop at ${siteConfig.domain}, and the business behind it.`,
  alternates: { canonical: "/about" },
};

const commitments = [
  {
    title: "Honest product information",
    text: "Every product page lists materials, sizes, what's included and care instructions, so you know exactly what you are buying.",
  },
  {
    title: "Clear prices",
    text: "Prices are in pounds sterling and include VAT where applicable. Delivery costs are shown before you pay.",
  },
  {
    title: "Fair returns",
    text: `Change your mind within ${siteConfig.returns.windowDays} days of delivery, longer than the 14 days required by law.`,
  },
  {
    title: "People you can reach",
    text: `Email or call us with any question. We reply within ${siteConfig.business.responseTime}.`,
  },
];

export default function AboutPage() {
  const { name, business, domain } = siteConfig;
  const categories = getAllCategories();

  return (
    <>
      <PageHeader
        title={`About ${name}`}
        description="Home décor for everyday living: simple, natural pieces that make a house feel like home."
      >
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About us" }]} />
      </PageHeader>

      <Container className="py-14 sm:py-20">
        <div className="prose-page max-w-3xl">
          <h2 className="!mt-0">Who we are</h2>
          <p>
            {name} is an independent online home décor shop based in {business.address.city}, in the United Kingdom.
            We sell a small, focused collection of {categories.map((c) => c.name.toLowerCase()).join(", ")}, in calm,
            natural tones that work together across your home.
          </p>
          <p>
            We started {name} because finding home décor that looks good together often means scrolling through
            thousands of products. We prefer to keep our range small, so every piece is easy to style with the rest,
            and the details are always clear.
          </p>
          <h2>How we choose our products</h2>
          <p>
            We look for pieces with simple shapes and natural textures, such as ceramic, stone-look finishes, linen,
            chunky knits and wood, that suit both modern and traditional homes. Each product page lists its materials,
            approximate size, what&apos;s included (and what isn&apos;t) and how to care for it.
          </p>
          <h2>Shopping with us</h2>
          <p>
            We deliver across the UK, dispatch orders within {siteConfig.shipping.processingTime} and offer{" "}
            {siteConfig.returns.windowDays}-day returns. Payments are handled securely by {siteConfig.payments.provider}
            . You can read exactly how delivery, returns and your data are handled in our{" "}
            <Link href="/policies/shipping">Shipping &amp; Delivery</Link>,{" "}
            <Link href="/policies/returns">Return &amp; Refund</Link> and <Link href="/policies/privacy">Privacy</Link>{" "}
            policies.
          </p>
        </div>
      </Container>

      <section className="bg-linen py-14 sm:py-20">
        <Container>
          <h2 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">Our commitments to you</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {commitments.map((c) => (
              <div key={c.title} className="rounded-3xl bg-ivory p-6">
                <h3 className="font-semibold text-ink">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone">{c.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Container className="py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl font-medium tracking-tight text-ink">Business information</h2>
            <p className="mt-3 text-stone">The business behind {name}:</p>
            <dl className="mt-6 divide-y divide-sand border-y border-sand text-sm">
              {[
                ["Business name", business.legalName],
                ["Company number", business.registrationNumber],
                ["VAT number", business.vatNumber],
                ["Business address", formatAddress().join(", ")],
                ["Email", business.email],
                ["Phone", business.phone],
                ["Customer service hours", business.hours],
                ["Website", domain],
              ]
                .filter(([, value]) => value)
                .map(([label, value]) => (
                <div key={label} className="grid grid-cols-5 gap-4 py-3">
                  <dt className="col-span-2 font-semibold text-ink">{label}</dt>
                  <dd className="col-span-3 text-stone">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex flex-col justify-center rounded-3xl bg-espresso p-8 text-ivory sm:p-12">
            <h2 className="font-serif text-3xl font-medium tracking-tight">Have a question?</h2>
            <p className="mt-3 leading-relaxed text-ivory/80">
              Whether it&apos;s about a product, an order or a return, we&apos;re here to help.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className={buttonClasses("light", "lg")}>
                Contact us
              </Link>
              <Link href="/shop" className={buttonClasses("light", "lg", "bg-transparent text-ivory ring-1 ring-ivory/40 hover:bg-ivory/10")}>
                Shop the collection
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
