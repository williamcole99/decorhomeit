import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { isPlaceholder } from "@/lib/utils";
import { Breadcrumbs, Container, PageHeader } from "@/components/ui/layout";
import { ContactDetails } from "@/components/ui/contact-details";
import { buttonClasses } from "@/components/ui/button";
import { MailIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${siteConfig.name} customer support by email or phone. Business address and support hours.`,
  alternates: { canonical: "/contact" },
};

const helpTopics = [
  { title: "Where is my order?", text: "Check processing and delivery times.", href: "/policies/shipping" },
  { title: "Returns & refunds", text: "How to start a return and when refunds arrive.", href: "/policies/returns" },
  { title: "Frequently asked questions", text: "Payments, shipping, products and more.", href: "/faq" },
];

export default function ContactPage() {
  const { business, name } = siteConfig;
  const emailReady = !isPlaceholder(business.email);

  return (
    <>
      <PageHeader
        title="Contact us"
        description={`Questions about a product, an order or a return? The ${name} team is here to help. We reply within ${business.responseTime}.`}
      >
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      </PageHeader>

      <Container className="grid gap-10 py-14 sm:py-20 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-sand bg-white p-6 sm:p-10">
            <h2 className="font-serif text-2xl text-ink sm:text-3xl">Get in touch</h2>
            <p className="mt-2 text-stone">
              Email is the fastest way to reach us. For order questions, please include your order number.
            </p>
            <ContactDetails className="mt-8" />
            {emailReady && (
              <a
                href={`mailto:${business.email}?subject=${encodeURIComponent(`Question for ${name}`)}`}
                className={buttonClasses("primary", "lg", "mt-10")}
              >
                <MailIcon className="h-4 w-4" /> Email us
              </a>
            )}
          </div>
          <p className="mt-6 text-sm text-stone">
            {name} is operated by {business.legalName}.
          </p>
        </div>

        <aside className="lg:col-span-5">
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-ink">Quick answers</h2>
          <ul className="mt-4 space-y-3">
            {helpTopics.map((t) => (
              <li key={t.href}>
                <Link href={t.href} className="block rounded-2xl bg-linen p-5 transition-colors hover:bg-sand/60">
                  <span className="block font-semibold text-ink">{t.title}</span>
                  <span className="mt-1 block text-sm text-stone">{t.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </Container>
    </>
  );
}
