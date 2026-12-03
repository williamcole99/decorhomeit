import { siteConfig } from "@/config/site";
import { getAllProducts, getCategoryBySlug } from "@/lib/catalog";
import { absoluteUrl } from "@/lib/utils";

/**
 * Product data feed for Meta Commerce Manager.
 * Add it under Catalog → Data sources → Data feed → Scheduled feed,
 * using https://decorhomeit.com/meta-catalog.csv
 *
 * Meta requires an image for every item: set `src` on each product's
 * first image before uploading the feed.
 */
const columns = [
  "id",
  "title",
  "description",
  "availability",
  "condition",
  "price",
  "sale_price",
  "link",
  "image_link",
  "additional_image_link",
  "brand",
  "product_type",
] as const;

function csv(value: string) {
  return /[",\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}

function money(amount: number) {
  return `${amount.toFixed(2)} ${siteConfig.currency}`;
}

export function GET() {
  const rows = getAllProducts().map((p) => {
    const images = p.images.filter((i) => i.src).map((i) => absoluteUrl(i.src));
    const onSale = p.compareAtPrice !== undefined && p.compareAtPrice > p.price;
    const record: Record<(typeof columns)[number], string> = {
      id: p.id,
      title: p.name,
      description: p.description.join(" "),
      availability: p.inStock ? "in stock" : "out of stock",
      condition: "new",
      price: money(onSale ? p.compareAtPrice! : p.price),
      sale_price: onSale ? money(p.price) : "",
      link: absoluteUrl(`/products/${p.slug}`),
      image_link: images[0] ?? "",
      additional_image_link: images.slice(1).join(","),
      brand: siteConfig.name,
      product_type: getCategoryBySlug(p.categorySlug)?.name ?? "",
    };
    return columns.map((c) => csv(record[c])).join(",");
  });

  return new Response([columns.join(","), ...rows].join("\n"), {
    headers: { "Content-Type": "text/csv; charset=utf-8" },
  });
}
