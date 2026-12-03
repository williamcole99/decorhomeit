"use client";

import Link from "next/link";
import { useCartCount } from "@/lib/cart-store";
import { BagIcon } from "@/components/ui/icons";

export function CartButton() {
  const count = useCartCount();
  return (
    <Link
      href="/cart"
      className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-linen"
      aria-label={count > 0 ? `Cart, ${count} ${count === 1 ? "item" : "items"}` : "Cart, empty"}
    >
      <BagIcon className="h-[22px] w-[22px]" />
      {count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-clay px-1 text-[0.65rem] font-bold text-white">
          {count}
        </span>
      )}
    </Link>
  );
}
