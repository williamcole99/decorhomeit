import Link from "next/link";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { legalLinks } from "@/config/navigation";
import { Breadcrumbs, Container, PageHeader } from "./layout";
import { ContactDetails } from "./contact-details";

/** Shared layout for the policy pages, with side navigation and contact box. */
export function PolicyLayout({
  title,
  intro,
  href,
  children,
}: {
  title: string;
  intro: string;
  href: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHeader title={title} description={intro}>
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: title }]} />
      </PageHeader>
      <Container className="grid gap-12 py-12 sm:py-16 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <nav aria-label="Policies" className="lg:sticky lg:top-28">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-stone">Policies</p>
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={link.href === href ? "page" : undefined}
                    className={
                      link.href === href
                        ? "block rounded-full bg-ink px-4 py-2 text-sm text-ivory lg:rounded-xl"
                        : "block rounded-full border border-sand px-4 py-2 text-sm text-ink hover:bg-linen lg:rounded-xl lg:border-transparent"
                    }
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
        <article className="lg:col-span-9">
          <p className="text-sm text-stone">Last updated: {siteConfig.legal.lastUpdated}</p>
          <div className="prose-page mt-6 max-w-3xl">{children}</div>
          <div className="mt-14 max-w-3xl rounded-3xl bg-linen p-6 sm:p-8">
            <h2 className="font-serif text-2xl text-ink">Questions about this policy?</h2>
            <p className="mt-2 text-sm text-stone">Contact us and we&apos;ll be glad to help.</p>
            <ContactDetails className="mt-6" />
          </div>
        </article>
      </Container>
    </>
  );
}
