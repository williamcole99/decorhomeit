import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** The DecorHomeIt mark: a house with an arched doorway and a round window. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("h-8 w-8", className)}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 14.2 16 4.5l12 9.7V26.5A1.5 1.5 0 0 1 26.5 28h-21A1.5 1.5 0 0 1 4 26.5V14.2Z"
        fill="var(--color-clay)"
      />
      <path d="M12 28v-6.5a4 4 0 0 1 8 0V28Z" fill="var(--color-ivory)" />
      <circle cx="16" cy="13.2" r="1.9" fill="var(--color-ivory)" />
    </svg>
  );
}

export function Logo({
  className,
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name}, home`}
      className={cn("inline-flex items-center gap-2.5", className)}
    >
      <LogoMark />
      <span
        className={cn(
          "font-serif text-[1.35rem] font-semibold leading-none tracking-tight",
          tone === "dark" ? "text-ink" : "text-ivory",
        )}
      >
        DecorHome
        <span className={cn("italic", tone === "dark" ? "text-clay" : "text-clay-light")}>It</span>
      </span>
    </Link>
  );
}
