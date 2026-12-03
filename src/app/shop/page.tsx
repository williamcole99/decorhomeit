import type { Metadata } from "next";
import { getAllProducts } from "@/lib/catalog";
import { Breadcrumbs, Container, PageHeader } from "@/components/ui/layout";
import { CategoryNav } from "@/components/product/category-nav";
import { ProductBrowser } from "@/components/product/product-browser";

export const metadata: Metadata = {
  title: "Shop All Home Décor",
  description: "Browse our full collection of vases, cushions, throws, lighting and kitchen and dining pieces.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <>
      <PageHeader
        title="Shop all"
        description="Our full collection of home décor: vases and accents, cushions and throws, lighting and lanterns, and kitchen and dining pieces."
      >
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Shop" }]} />
      </PageHeader>
      <Container className="py-10 sm:py-14">
        <div className="mb-8">
          <CategoryNav active="/shop" />
        </div>
        <ProductBrowser products={getAllProducts()} />
      </Container>
    </>
  );
}
