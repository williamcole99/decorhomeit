import Link from "next/link";
import type { Product } from "@/data/types";
import { getCategoryBySlug } from "@/lib/catalog";
import { SiteImage } from "@/components/ui/site-image";
import { Price } from "./price";
import { QuickAddButton } from "./add-to-cart";

export function ProductCard({ product }: { product: Product }) {
  const category = getCategoryBySlug(product.categorySlug);
  const href = `/products/${product.slug}`;

  return (
    <article className="group flex flex-col">
      <Link href={href} className="relative block" tabIndex={-1} aria-hidden="true">
        <SiteImage
          image={product.images[0]}
          className="transition duration-300 group-hover:brightness-[0.97]"
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
        />
        {!product.inStock && (
          <span className="absolute left-3 top-3 rounded-full bg-ink px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-ivory">
            Sold out
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col pt-4">
        {category && <p className="text-xs uppercase tracking-[0.14em] text-stone">{category.name}</p>}
        <h3 className="mt-1.5 text-[0.95rem] font-semibold leading-snug text-ink">
          <Link href={href} className="hover:text-clay">
            {product.name}
          </Link>
        </h3>
        <Price price={product.price} compareAtPrice={product.compareAtPrice} className="mt-1.5 text-sm" />
        <div className="mt-auto pt-4">
          <QuickAddButton product={product} />
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
