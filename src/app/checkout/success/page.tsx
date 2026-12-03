import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/layout";
import { buttonClasses } from "@/components/ui/button";
import { CheckIcon } from "@/components/ui/icons";
import { CompleteOrder } from "@/components/cart/complete-order";

export const metadata: Metadata = {
  title: "Thank You for Your Order",
  robots: { index: false },
};

export default function CheckoutSuccessPage() {
  const { business, shipping } = siteConfig;
  return (
    <Container className="max-w-2xl py-16 text-center sm:py-24">
      <CompleteOrder />
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage/15 text-sage">
        <CheckIcon className="h-7 w-7" />
      </span>
      <h1 className="mt-6 font-serif text-4xl font-medium tracking-tight text-ink">Thank you for your order</h1>
      <p className="mt-4 leading-relaxed text-stone">
        Your payment was received and a confirmation email is on its way. We dispatch orders within{" "}
        {shipping.processingTime} and will email you tracking details once your order is on its way.
      </p>
      <p className="mt-4 leading-relaxed text-stone">
        Questions about your order? Email us at {business.email} and include the email address you used at checkout.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/shop" className={buttonClasses("primary", "lg")}>
          Continue shopping
        </Link>
        <Link href="/policies/shipping" className={buttonClasses("secondary", "lg")}>
          Delivery information
        </Link>
      </div>
    </Container>
  );
}
