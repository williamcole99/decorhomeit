import { formatPrice, cn } from "@/lib/utils";

export function Price({
  price,
  compareAtPrice,
  className,
}: {
  price: number;
  compareAtPrice?: number;
  className?: string;
}) {
  const onSale = compareAtPrice !== undefined && compareAtPrice > price;
  return (
    <p className={cn("flex items-baseline gap-2", className)}>
      <span className={cn("font-semibold", onSale ? "text-clay" : "text-ink")}>
        {onSale && <span className="sr-only">Sale price: </span>}
        {formatPrice(price)}
      </span>
      {onSale && (
        <s className="text-sm text-stone">
          <span className="sr-only">Regular price: </span>
          {formatPrice(compareAtPrice)}
        </s>
      )}
    </p>
  );
}
