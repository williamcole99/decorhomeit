import Link from "next/link";
import { shopLinks } from "@/config/navigation";
import { cn } from "@/lib/utils";

/** Category filter chips. `active` is the current href. */
export function CategoryNav({ active }: { active: string }) {
  return (
    <nav aria-label="Product categories" className="-mx-4 overflow-x-auto px-4 pb-1">
      <ul className="flex gap-2 whitespace-nowrap">
        {shopLinks.map((link) => {
          const isActive = link.href === active;
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-block rounded-full border px-4 py-2 text-sm transition-colors",
                  isActive
                    ? "border-ink bg-ink text-ivory"
                    : "border-sand bg-white text-ink hover:border-ink",
                )}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
