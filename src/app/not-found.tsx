import Link from "next/link";
import { Container } from "@/components/ui/layout";
import { buttonClasses } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="max-w-xl py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-clay">Page not found</p>
      <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-4 text-stone">The page may have moved, or the link may be incorrect.</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/" className={buttonClasses("primary", "lg")}>
          Go to homepage
        </Link>
        <Link href="/shop" className={buttonClasses("secondary", "lg")}>
          Shop all products
        </Link>
      </div>
    </Container>
  );
}
