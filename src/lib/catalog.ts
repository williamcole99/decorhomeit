import { categories } from "@/data/categories";
import { products } from "@/data/products";

export function getAllProducts() {
  return products;
}

export function getFeaturedProducts(limit = 8) {
  return products.filter((p) => p.featured).slice(0, limit);
}

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string) {
  return products.find((p) => p.id === id);
}

export function getAllCategories() {
  return categories;
}

export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getProductsByCategory(categorySlug: string) {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getRelatedProducts(productSlug: string, limit = 4) {
  const product = getProductBySlug(productSlug);
  if (!product) return [];
  const sameCategory = products.filter(
    (p) => p.categorySlug === product.categorySlug && p.slug !== productSlug,
  );
  const others = products.filter(
    (p) => p.categorySlug !== product.categorySlug && p.featured,
  );
  return [...sameCategory, ...others].slice(0, limit);
}
