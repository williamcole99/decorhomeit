import { categories } from "@/data/categories";

export type NavLink = { label: string; href: string };

export const shopLinks: NavLink[] = [
  { label: "Shop all", href: "/shop" },
  ...categories.map((c) => ({ label: c.name, href: `/collections/${c.slug}` })),
];

export const mainNav: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const helpLinks: NavLink[] = [
  { label: "Contact us", href: "/contact" },
  { label: "FAQ", href: "/faq" },
  { label: "Shipping & Delivery", href: "/policies/shipping" },
  { label: "Returns & Refunds", href: "/policies/returns" },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy Policy", href: "/policies/privacy" },
  { label: "Terms & Conditions", href: "/policies/terms" },
  { label: "Shipping & Delivery Policy", href: "/policies/shipping" },
  { label: "Return & Refund Policy", href: "/policies/returns" },
];

export const companyLinks: NavLink[] = [
  { label: "About us", href: "/about" },
  { label: "Contact", href: "/contact" },
];
