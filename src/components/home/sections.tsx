import Link from "next/link";
import { homeContent } from "@/data/home";
import { siteConfig } from "@/config/site";
import { getAllCategories, getFeaturedProducts } from "@/lib/catalog";
import { Container, SectionHeading } from "@/components/ui/layout";
import { SiteImage } from "@/components/ui/site-image";
import { buttonClasses } from "@/components/ui/button";
import { ArrowRightIcon, ChatIcon, ReturnIcon, TagIcon, TruckIcon } from "@/components/ui/icons";
import { ProductGrid } from "@/components/product/product-card";
import { freeDeliveryOver, standardShipping } from "@/lib/shipping";
import { formatPrice, formatPriceShort } from "@/lib/utils";

export function Hero() {
  const { hero } = homeContent;
  return (
    <section className="bg-linen">
      <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-clay">{hero.eyebrow}</p>
          <h1 className="font-serif text-5xl font-medium leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-stone">{hero.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={hero.primaryCta.href} className={buttonClasses("primary", "lg")}>
              {hero.primaryCta.label}
            </Link>
            <Link href={hero.secondaryCta.href} className={buttonClasses("secondary", "lg")}>
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>
        <SiteImage image={hero.image} priority className="rounded-3xl" />
      </Container>
    </section>
  );
}

export function TrustStrip() {
  const { shipping, returns, business } = siteConfig;
  const items = [
    {
      icon: TagIcon,
      title: "Clear pricing",
      text: "Prices in pounds sterling, including VAT where applicable. Delivery costs shown before you pay.",
      href: "/policies/terms#pricing",
    },
    {
      icon: TruckIcon,
      title: freeDeliveryOver ? `Free delivery over ${formatPriceShort(freeDeliveryOver)}` : "UK delivery",
      text: `Dispatched in ${shipping.processingTime}. Standard UK delivery is ${formatPrice(standardShipping.price)} on smaller orders.`,
      href: "/policies/shipping",
    },
    {
      icon: ReturnIcon,
      title: `${returns.windowDays}-day returns`,
      text: "Changed your mind? Return unused items for a refund.",
      href: "/policies/returns",
    },
    {
      icon: ChatIcon,
      title: "Customer support",
      text: `Email us any time. We reply within ${business.responseTime}.`,
      href: "/contact",
    },
  ];

  return (
    <section aria-label="Store policies" className="border-b border-sand">
      <Container className="grid grid-cols-1 divide-y divide-sand sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {items.map(({ icon: Icon, title, text, href }) => (
          <Link key={title} href={href} className="group flex gap-4 py-6 sm:px-4 lg:px-6 lg:first:pl-0">
            <Icon className="mt-0.5 h-6 w-6 shrink-0 text-clay" />
            <span>
              <span className="block text-sm font-semibold text-ink group-hover:text-clay">{title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-stone">{text}</span>
            </span>
          </Link>
        ))}
      </Container>
    </section>
  );
}

export function CategoryTiles() {
  const categories = getAllCategories();
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Shop by category"
          title="Find what your room needs"
          action={
            <Link href="/shop" className="inline-flex items-center gap-1.5 text-sm font-semibold text-clay hover:underline">
              View all products <ArrowRightIcon className="h-4 w-4" />
            </Link>
          }
        />
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {categories.map((category) => (
            <Link key={category.slug} href={`/collections/${category.slug}`} className="group block">
              <SiteImage
                image={category.image}
                className="transition duration-300 group-hover:brightness-[0.97]"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />
              <h3 className="mt-4 flex items-center justify-between gap-2 font-serif text-lg font-medium text-ink sm:text-xl">
                {category.name}
                <ArrowRightIcon className="h-4 w-4 shrink-0 text-clay transition-transform group-hover:translate-x-1" />
              </h3>
              <p className="mt-1 hidden text-sm leading-relaxed text-stone sm:block">{category.description}</p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function FeaturedProducts() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Featured"
          title="Pieces we love right now"
          action={
            <Link href="/shop" className={buttonClasses("secondary", "md")}>
              Shop all products
            </Link>
          }
        />
        <ProductGrid products={getFeaturedProducts(4)} />
      </Container>
    </section>
  );
}

export function PromoBanner() {
  const { promo } = homeContent;
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="grid overflow-hidden rounded-3xl bg-espresso text-ivory lg:grid-cols-2">
          <SiteImage image={promo.image} className="rounded-none lg:aspect-auto lg:h-full" />
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-clay-light">{promo.eyebrow}</p>
            <h2 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">{promo.title}</h2>
            <p className="mt-4 max-w-md leading-relaxed text-ivory/80">{promo.text}</p>
            <Link href={promo.cta.href} className={buttonClasses("light", "lg", "mt-8 self-start")}>
              {promo.cta.label}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function BrandIntro() {
  const { intro } = homeContent;
  return (
    <section className="bg-linen py-16 sm:py-20">
      <Container className="max-w-3xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-clay">{intro.eyebrow}</p>
        <h2 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">{intro.title}</h2>
        {intro.text.map((p) => (
          <p key={p} className="mt-4 leading-relaxed text-stone">
            {p}
          </p>
        ))}
        <Link href={intro.cta.href} className={buttonClasses("secondary", "md", "mt-8")}>
          {intro.cta.label}
        </Link>
      </Container>
    </section>
  );
}

export function HelpCta() {
  const links = [
    { label: "Shipping & Delivery", href: "/policies/shipping" },
    { label: "Returns & Refunds", href: "/policies/returns" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact us", href: "/contact" },
  ];
  return (
    <section className="py-16 sm:py-20">
      <Container className="text-center">
        <h2 className="font-serif text-3xl font-medium tracking-tight text-ink">Questions before you order?</h2>
        <p className="mx-auto mt-3 max-w-xl leading-relaxed text-stone">
          Everything about shipping, returns and payment is explained in our policies. If you can&apos;t find an
          answer, our team is happy to help.
        </p>
        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={buttonClasses("secondary", "md")}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
