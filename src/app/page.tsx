import { siteConfig } from "@/config/site";
import { absoluteUrl, isPlaceholder } from "@/lib/utils";
import {
  BrandIntro,
  CategoryTiles,
  FeaturedProducts,
  HelpCta,
  Hero,
  PromoBanner,
  TrustStrip,
} from "@/components/home/sections";

function OrganizationJsonLd() {
  const { business, social } = siteConfig;
  const data = {
    "@context": "https://schema.org",
    "@type": "OnlineStore",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: absoluteUrl("/icon.svg"),
    description: siteConfig.description,
    ...(!isPlaceholder(business.legalName) && { legalName: business.legalName }),
    ...(!isPlaceholder(business.email) && { email: business.email }),
    ...(!isPlaceholder(business.phone) && { telephone: business.phone }),
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.line1,
      addressLocality: business.address.city,
      postalCode: business.address.postalCode,
      addressCountry: business.address.countryCode,
    },
    sameAs: Object.values(social).filter(Boolean),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default function HomePage() {
  return (
    <>
      <OrganizationJsonLd />
      <Hero />
      <TrustStrip />
      <CategoryTiles />
      <FeaturedProducts />
      <PromoBanner />
      <BrandIntro />
      <HelpCta />
    </>
  );
}
