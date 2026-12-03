import type { MetadataRoute } from "next";
import { getAllCategories, getAllProducts } from "@/lib/catalog";
import { absoluteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "/",
    "/shop",
    "/about",
    "/contact",
    "/faq",
    "/policies/privacy",
    "/policies/terms",
    "/policies/shipping",
    "/policies/returns",
  ];
  return [
    ...staticPaths.map((path) => ({ url: absoluteUrl(path) })),
    ...getAllCategories().map((c) => ({ url: absoluteUrl(`/collections/${c.slug}`) })),
    ...getAllProducts().map((p) => ({ url: absoluteUrl(`/products/${p.slug}`) })),
  ];
}
