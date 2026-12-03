import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { formatAddress } from "@/lib/utils";
import { PolicyLayout } from "@/components/ui/policy-layout";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `The terms that apply when you use the ${siteConfig.name} website and buy from our shop.`,
  alternates: { canonical: "/policies/terms" },
};

export default function TermsPage() {
  const { name, url, business, payments, legal } = siteConfig;
  return (
    <PolicyLayout
      title="Terms & Conditions"
      href="/policies/terms"
      intro={`These terms apply when you use ${url} or buy products from ${name}. Please read them before placing an order.`}
    >
      <h2 id="about">1. About us</h2>
      <p>
        {name} is an online shop run by <strong>{business.legalName}</strong>, {formatAddress().join(", ")}.
        {business.registrationNumber && <> Company number: {business.registrationNumber}.</>}
        {business.vatNumber && <> VAT number: {business.vatNumber}.</>} You can contact us at {business.email} or{" "}
        {business.phone}.
      </p>

      <h2 id="agreement">2. Using these terms</h2>
      <p>
        By placing an order, you agree to these Terms &amp; Conditions, our{" "}
        <Link href="/policies/shipping">Shipping &amp; Delivery Policy</Link> and our{" "}
        <Link href="/policies/returns">Return &amp; Refund Policy</Link>. Our{" "}
        <Link href="/policies/privacy">Privacy Policy</Link> explains how we use your personal information. You must
        be at least {legal.minimumAge} years old to place an order.
      </p>

      <h2 id="products">3. Products and descriptions</h2>
      <p>
        We describe and photograph our products as accurately as we can, including materials, sizes and care
        instructions. Colours may look slightly different on different screens, and natural materials such as wood,
        stone and ceramic glazes vary from piece to piece. Sizes are approximate. If a product is not as described,
        see our <Link href="/policies/returns">Return &amp; Refund Policy</Link>.
      </p>

      <h2 id="pricing">4. Prices</h2>
      <ul>
        <li>All prices are in pounds sterling (GBP) and include VAT where applicable.</li>
        <li>Delivery costs are shown in your cart and at checkout before you pay. There are no hidden charges.</li>
        <li>We may change our prices, but changes will not affect orders we have already confirmed.</li>
        <li>
          If a product is listed at the wrong price because of an error, we will contact you before dispatch and let
          you choose to continue at the correct price or cancel for a full refund.
        </li>
      </ul>

      <h2 id="orders">5. Your order</h2>
      <p>
        After you place an order, we will email you to confirm we have received it. The contract between us is formed
        when we confirm your order. We may decline or cancel an order, for example if an item is out of stock or we
        suspect fraud. If we cancel an order after you have paid, we will refund you in full.
      </p>

      <h2 id="payment">6. Payment</h2>
      <p>
        Payment is taken at checkout and processed securely by {payments.provider}. We accept {payments.methods}. We
        never see or store your full card details.
      </p>

      <h2 id="delivery">7. Delivery</h2>
      <p>
        Delivery areas, dispatch times, costs and estimates are explained in our{" "}
        <Link href="/policies/shipping">Shipping &amp; Delivery Policy</Link>. The goods are your responsibility once
        they have been delivered to the address you gave us.
      </p>

      <h2 id="cancellation">8. Your right to cancel, and returns</h2>
      <p>
        You have a legal right to cancel your order within 14 days of receiving your goods, and we also offer a longer
        returns window. Full details are in our <Link href="/policies/returns">Return &amp; Refund Policy</Link>.
      </p>

      <h2 id="consumer-rights">9. Your consumer rights</h2>
      <p>
        We are under a legal duty to supply products that are as described, of satisfactory quality and fit for
        purpose. Nothing in these terms affects your legal rights under the Consumer Rights Act 2015. For advice about
        your rights, contact Citizens Advice.
      </p>

      <h2 id="liability">10. Our responsibility to you</h2>
      <p>
        If we fail to comply with these terms, we are responsible for loss or damage you suffer that is a foreseeable
        result of our breach. We are not responsible for loss or damage that is not foreseeable, or for business
        losses. We do not exclude or limit our liability where it would be unlawful to do so, including for death or
        personal injury caused by our negligence, or for fraud.
      </p>

      <h2 id="ip">11. Website content</h2>
      <p>
        The content on this website, including text, logos and images, belongs to {business.legalName} or its
        licensors and may not be copied or reused without permission. You agree not to misuse the website, for
        example by trying to access it without permission or interfering with how it works.
      </p>

      <h2 id="law">12. Law and disputes</h2>
      <p>
        These terms are governed by the laws of {legal.governingLaw}. You can bring legal proceedings in the courts of
        England and Wales. If you live in Scotland or Northern Ireland, you can also bring proceedings in your local
        courts.
      </p>

      <h2 id="changes">13. Changes to these terms</h2>
      <p>
        We may update these terms from time to time. The version in force when you place your order applies to that
        order.
      </p>

      <h2 id="contact">14. Contact</h2>
      <p>
        Questions about these terms? Email {business.email} or visit our <Link href="/contact">contact page</Link>.
      </p>
    </PolicyLayout>
  );
}
