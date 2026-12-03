import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "light";
type Size = "md" | "lg" | "sm";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-clay text-white hover:bg-clay-dark",
  secondary: "border border-ink/80 text-ink hover:bg-ink hover:text-ivory",
  light: "bg-ivory text-ink hover:bg-linen",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-3.5 text-sm",
};

/** Shared button styles for <button> and <Link> elements. */
export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}
