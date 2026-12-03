import Link from "next/link";
import { siteConfig } from "@/config/site";
import { mainNav, shopLinks } from "@/config/navigation";
import { Container } from "@/components/ui/layout";
import { Logo } from "@/components/ui/logo";
import { ChevronDownIcon } from "@/components/ui/icons";
import { CartButton } from "./cart-button";
import { MobileMenu } from "./mobile-menu";

function AnnouncementBar() {
  const { text, href } = siteConfig.announcement;
  if (!text) return null;
  return (
    <div className="bg-espresso text-ivory">
      <Container className="py-2.5 text-center text-xs tracking-wide sm:text-sm">
        {href ? (
          <Link href={href} className="hover:underline">
            {text}
          </Link>
        ) : (
          text
        )}
      </Container>
    </div>
  );
}

export function Header() {
  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-40 border-b border-sand bg-ivory/95 backdrop-blur supports-[backdrop-filter]:bg-ivory/85">
        <Container className="flex h-16 items-center justify-between gap-4 lg:h-20">
          <div className="flex items-center gap-2 lg:hidden">
            <MobileMenu />
          </div>

          <Logo />

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            <div className="group relative">
              <Link
                href="/shop"
                className="inline-flex items-center gap-1 py-2 text-sm font-medium text-ink hover:text-clay"
                aria-haspopup="true"
              >
                Shop
                <ChevronDownIcon className="h-4 w-4 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
              </Link>
              <div className="invisible absolute left-1/2 top-full z-50 w-60 -translate-x-1/2 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <ul className="rounded-2xl border border-sand bg-ivory p-2 shadow-lg shadow-ink/5">
                  {shopLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="block rounded-xl px-4 py-2.5 text-sm text-ink hover:bg-linen hover:text-clay"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {mainNav.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm font-medium text-ink hover:text-clay">
                {link.label}
              </Link>
            ))}
          </nav>

          <CartButton />
        </Container>
      </header>
    </>
  );
}
