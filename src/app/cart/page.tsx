import type { Metadata } from "next";
import { Container } from "@/components/ui/layout";
import { CartView } from "@/components/cart/cart-view";

export const metadata: Metadata = {
  title: "Your Cart",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <Container className="py-10 sm:py-14">
      <h1 className="mb-8 font-serif text-4xl font-medium tracking-tight text-ink sm:mb-10 sm:text-5xl">Your cart</h1>
      <CartView />
    </Container>
  );
}
