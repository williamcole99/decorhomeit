"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { mainNav, shopLinks } from "@/config/navigation";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.documentElement.dataset.menuOpen = "true";
    window.addEventListener("keydown", onKey);
    return () => {
      delete document.documentElement.dataset.menuOpen;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-linen"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
      >
        {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-y border-sand bg-ivory px-4 pb-10 pt-6 shadow-xl shadow-ink/10 sm:px-6"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-clay">Shop</p>
          <ul className="mb-8 divide-y divide-sand border-y border-sand">
            {shopLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={close} className="block py-3.5 text-base text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="space-y-1">
            {[...mainNav, { label: "Cart", href: "/cart" }].map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={close} className="block py-2 font-serif text-2xl text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
