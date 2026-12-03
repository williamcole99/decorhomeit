import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { describeCost, describeDeliveryTime, shippingMethods } from "@/lib/shipping";
import { Breadcrumbs, Container, PageHeader } from "@/components/ui/layout";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: `Answers about ordering, payment, delivery, returns and products at ${siteConfig.name}.`,
  alternates: { canonical: "/faq" },
};

type Faq = { q: string; a: ReactNode };

function getFaqs(): { title: string; items: Faq[] }[] {
  const { business, payments, shipping, returns } = siteConfig;
  return [
    {
      title: "Orders & payment",
      items: [
        {
          q: "How do I place an order?",
          a: "Add items to your cart, review your cart, then select “Proceed to secure checkout”. You will enter your delivery address, choose a delivery option and see the full total before you pay. We then email you an order confirmation.",
        },
        {
          q: "Which payment methods do you accept?",
          a: `We accept ${payments.methods}. Payments are processed securely by ${payments.provider}.`,
        },
        {
          q: "Is it safe to pay on your website?",
          a: `Yes. Our site uses HTTPS encryption, and your card details are entered directly with ${payments.provider}. We never see or store your full card number.`,
        },
        {
          q: "Are there any hidden charges?",
          a: "No. Prices are in pounds sterling and include VAT where applicable. Your delivery cost is shown in your cart and at checkout before you pay.",
        },
        {
          q: "Can I change or cancel my order?",
          a: (
            <>
              Email us at {business.email} as soon as possible. If your order hasn&apos;t been dispatched yet, we can
              change or cancel it and refund you in full.
            </>
          ),
        },
      ],
    },
    {
      title: "Delivery",
      items: [
        {
          q: "Where do you deliver?",
          a: `We deliver to ${shipping.regions}. ${shipping.internationalNote}`,
        },
        {
          q: "How much is delivery?",
          a: (
            <>
              {shippingMethods.map((m) => `${m.name}: ${describeCost(m)}.`).join(" ")} See our{" "}
              <Link href="/policies/shipping">Shipping &amp; Delivery Policy</Link>.
            </>
          ),
        },
        {
          q: "How long will my order take?",
          a: `Orders are dispatched within ${shipping.processingTime}. ${shippingMethods
            .map((m) => `${m.name} then takes ${describeDeliveryTime(m)}`)
            .join("; ")}.`,
        },
        {
          q: "How can I track my order?",
          a: "When your order is dispatched, we email you a tracking number so you can follow your delivery.",
        },
      ],
    },
    {
      title: "Returns & refunds",
      items: [
        {
          q: "What is your returns policy?",
          a: (
            <>
              You can return items within {returns.windowDays} days of delivery if they are {returns.condition}. Read
              the full <Link href="/policies/returns">Return &amp; Refund Policy</Link>.
            </>
          ),
        },
        {
          q: "When will I get my refund?",
          a: `Refunds go back to your original payment method within ${returns.refundProcessingTime} of us receiving your return.`,
        },
        {
          q: "My item arrived damaged or faulty. What should I do?",
          a: `Email ${business.email} with your order number and photos, ideally within ${returns.damagedReportDays} days of delivery. We will send a replacement or give you a full refund, and cover the return postage.`,
        },
      ],
    },
    {
      title: "Products",
      items: [
        {
          q: "Will the product look exactly like the photos?",
          a: "We describe and photograph products as accurately as we can. Colours may look slightly different on different screens, and natural materials and glazes vary slightly from piece to piece.",
        },
        {
          q: "Are cushion pads included?",
          a: "No. Our cushion listings are for covers only, as stated on each product page. The pad size that fits is listed under “Details & dimensions”.",
        },
        {
          q: "Do lamps and lanterns come with bulbs or candles?",
          a: "No. Bulbs and candles are not included unless the product page says so. Our lamps come with a UK plug, and the bulb type is listed on each product page.",
        },
      ],
    },
  ];
}

export default function FaqPage() {
  const sections = getFaqs();
  return (
    <>
      <PageHeader
        title="Frequently asked questions"
        description="Quick answers about ordering, payment, delivery, returns and our products."
      >
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />
      </PageHeader>
      <Container className="max-w-3xl py-14 sm:py-20">
        {sections.map((section) => (
          <section key={section.title} className="mb-12 last:mb-0">
            <h2 className="mb-4 font-serif text-2xl font-medium text-ink sm:text-3xl">{section.title}</h2>
            <div className="border-t border-sand">
              {section.items.map((item) => (
                <details key={item.q} className="group border-b border-sand py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span className="text-xl leading-none text-stone transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <div className="prose-page pt-3 text-[0.95rem]">
                    <p>{item.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}
        <div className="mt-14 rounded-3xl bg-linen p-8 text-center">
          <h2 className="font-serif text-2xl text-ink">Still have a question?</h2>
          <p className="mt-2 text-stone">
            <Link href="/contact" className="font-semibold text-clay underline">
              Contact us
            </Link>{" "}
            and we&apos;ll reply within {siteConfig.business.responseTime}.
          </p>
        </div>
      </Container>
    </>
  );
}
