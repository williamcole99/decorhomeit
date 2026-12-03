import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllCategories, getCategoryBySlug, getProductsByCategory } from "@/lib/catalog";
import { Breadcrumbs, Container, PageHeader } from "@/components/ui/layout";
import { CategoryNav } from "@/components/product/category-nav";
import { ProductBrowser } from "@/components/product/product-browser";

export function generateStaticParams() {
  return getAllCategories().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};
  return {
    title: category.name,
    description: category.description,
    alternates: { canonical: `/collections/${category.slug}` },
  };
}

export default async function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  return (
    <>
      <PageHeader title={category.name} description={category.description}>
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Shop", href: "/shop" }, { label: category.name }]}
        />
      </PageHeader>
      <Container className="py-10 sm:py-14">
        <div className="mb-8">
          <CategoryNav active={`/collections/${category.slug}`} />
        </div>
        <ProductBrowser products={getProductsByCategory(category.slug)} />
      </Container>
    </>
  );
}
