import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { formatAddress } from "@/lib/utils";
import { PolicyLayout } from "@/components/ui/policy-layout";

export const metadata: Metadata = {
  title: "Return & Refund Policy",
  description: `How returns, cancellations and refunds work at ${siteConfig.name}.`,
  alternates: { canonical: "/policies/returns" },
};

export default function ReturnsPolicyPage() {
  const { business, returns } = siteConfig;
  return (
    <PolicyLayout
      title="Return & Refund Policy"
      href="/policies/returns"
      intro="If something isn't right, here's exactly how to return it and get your money back."
    >
      <h2 id="summary">Summary</h2>
      <ul>
        <li>
          Changed your mind? Return unused items within <strong>{returns.windowDays} days</strong> of delivery.
        </li>
        <li>Items must be {returns.condition}.</li>
        <li>
          Refunds go back to your original payment method within {returns.refundProcessingTime} of us receiving your
          return.
        </li>
        <li>Faulty, damaged or incorrect items: we will put it right at no cost to you.</li>
        <li>Your statutory rights under UK consumer law are not affected.</li>
      </ul>

      <h2 id="change-of-mind">1. Change-of-mind returns ({returns.windowDays} days)</h2>
      <p>
        You can return most items within {returns.windowDays} days of delivery for any reason. To be eligible, items
        must be {returns.condition}. Please keep your order number or proof of purchase.
      </p>
      {returns.nonReturnable && <p>The following items cannot be returned: {returns.nonReturnable}.</p>}

      <h2 id="right-to-cancel">2. Your legal right to cancel</h2>
      <p>
        Under the Consumer Contracts (Information, Cancellation and Additional Charges) Regulations 2013, you have the
        right to cancel your order within 14 days of receiving your goods, without giving a reason. Our{" "}
        {returns.windowDays}-day returns window is longer than this legal minimum.
      </p>
      <p>
        To cancel, email us at {business.email} or write to {business.legalName}, {formatAddress().join(", ")}, with a
        clear statement that you want to cancel. You then have 14 days to send the goods back. When you cancel, we
        refund the price of the goods and the cost of standard delivery. We may reduce your refund if the goods have
        been handled more than necessary to check their nature, characteristics and how they work.
      </p>

      <h2 id="how">3. How to return an item</h2>
      <ol>
        <li>Email us at {business.email} with your order number and the item(s) you want to return.</li>
        <li>We will reply within {business.responseTime} with the return address and instructions.</li>
        <li>Pack the item securely, ideally in its original packaging, and send it with a tracked service.</li>
      </ol>
      <p>Please contact us before sending anything back, so we can match your return to your order.</p>

      <h2 id="return-shipping">4. Return postage</h2>
      <p>{returns.returnShippingPaidBy}</p>

      <h2 id="refunds">5. Refunds</h2>
      <p>
        We will email you when your return arrives. Refunds are made to your original payment method within{" "}
        {returns.refundProcessingTime} of us receiving the goods, or of you providing proof that you sent them back,
        whichever is sooner. Your bank may take a few more days to show the refund in your account.
      </p>

      <h2 id="faulty">6. Faulty, damaged or incorrect items</h2>
      <p>
        Please check your order when it arrives. If anything is faulty, damaged or not what you ordered, email us at{" "}
        {business.email} with your order number and photos, ideally within {returns.damagedReportDays} days of
        delivery. We will offer a replacement or a full refund, including delivery costs, and cover the cost of
        returning the item.
      </p>
      <p>
        Under the Consumer Rights Act 2015, goods must be as described, of satisfactory quality and fit for purpose. If
        they are not, you are entitled to a full refund within 30 days of delivery, and to a repair or replacement
        after that.
      </p>

      <h2 id="exchanges">7. Exchanges</h2>
      <p>
        The quickest way to get a different item is to return the one you have for a refund and place a new order. If
        you would like help, just email us.
      </p>

      <h2 id="cancellations">8. Cancelling before dispatch</h2>
      <p>
        If you want to cancel an order before it has been dispatched, email us as soon as possible. We will cancel it
        and refund you in full. If it has already been dispatched, you can return it under this policy when it
        arrives.
      </p>

      <h2 id="more">9. More information</h2>
      <p>
        See also our <Link href="/policies/terms">Terms &amp; Conditions</Link> and{" "}
        <Link href="/policies/shipping">Shipping &amp; Delivery Policy</Link>.
      </p>
    </PolicyLayout>
  );
}
