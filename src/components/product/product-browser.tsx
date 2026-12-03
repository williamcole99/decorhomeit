"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/data/types";
import { ProductGrid } from "./product-card";

const sortOptions = {
  featured: "Featured",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  name: "Name: A to Z",
} as const;

type SortKey = keyof typeof sortOptions;

/** Product grid with a sort control (used on the shop and collection pages). */
export function ProductBrowser({ products }: { products: Product[] }) {
  const [sort, setSort] = useState<SortKey>("featured");

  const sorted = useMemo(() => {
    const list = [...products];
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "featured") list.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    return list;
  }, [products, sort]);

  return (
    <div>
      <div className="mb-8 flex items-center justify-between gap-4 border-b border-sand pb-4">
        <p className="text-sm text-stone">
          {products.length} {products.length === 1 ? "product" : "products"}
        </p>
        <label className="flex items-center gap-2 text-sm text-stone">
          <span className="hidden sm:inline">Sort by</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="rounded-full border border-sand bg-white px-4 py-2 text-sm text-ink focus:border-clay focus:outline-none"
          >
            {Object.entries(sortOptions).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>
      {sorted.length > 0 ? (
        <ProductGrid products={sorted} />
      ) : (
        <p className="py-16 text-center text-stone">No products in this collection yet.</p>
      )}
    </div>
  );
}
