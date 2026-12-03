import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { describeCost, describeDeliveryTime, freeDeliveryOver, shippingMethods } from "@/lib/shipping";
import { formatPriceShort } from "@/lib/utils";
import { PolicyLayout } from "@/components/ui/policy-layout";

export const metadata: Metadata = {
  title: "Shipping & Delivery Policy",
  description: `Where ${siteConfig.name} delivers, dispatch times, delivery costs and delivery estimates.`,
  alternates: { canonical: "/policies/shipping" },
};

export default function ShippingPolicyPage() {
  const { name, business, shipping, returns } = siteConfig;
  return (
    <PolicyLayout
      title="Shipping & Delivery Policy"
      href="/policies/shipping"
      intro="Everything you need to know about how and when your order will arrive."
    >
      <h2 id="summary">Summary</h2>
      <ul>
        <li>We deliver to {shipping.regions}.</li>
        <li>Orders are dispatched within {shipping.processingTime}.</li>
        {freeDeliveryOver !== undefined && (
          <li>Free standard delivery on orders over {formatPriceShort(freeDeliveryOver)}.</li>
        )}
        <li>You will see your delivery cost before you pay. There are no hidden charges.</li>
      </ul>

      <h2 id="where">1. Where we deliver</h2>
      <p>
        We currently deliver to {shipping.regions}. {shipping.internationalNote}
      </p>

      <h2 id="processing">2. Dispatch times</h2>
      <p>
        Orders are packed and dispatched within <strong>{shipping.processingTime}</strong> of payment being confirmed.
        Working days are Monday to Friday, excluding UK bank holidays. Orders placed on a weekend or bank holiday are
        dispatched from the next working day. If your order is delayed for any reason, we will email you.
      </p>

      <h2 id="methods">3. Delivery options and costs</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Delivery option</th>
            <th scope="col">Cost</th>
            <th scope="col">Estimated delivery after dispatch</th>
          </tr>
        </thead>
        <tbody>
          {shippingMethods.map((m) => (
            <tr key={m.id}>
              <td>{m.name}</td>
              <td>{describeCost(m)}</td>
              <td>{describeDeliveryTime(m)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        All delivery prices are in pounds sterling and include VAT where applicable. Your delivery cost is shown in
        your cart and at checkout before you pay. Delivery times are estimates from our carriers and are not
        guaranteed.
      </p>

      <h2 id="carriers">4. Carriers and tracking</h2>
      <p>
        We deliver with {shipping.carriers}. When your order is dispatched, we will email you a tracking number so you
        can follow your delivery.
      </p>

      <h2 id="address">5. Delivery address</h2>
      <p>
        Please check that your delivery address is correct and complete at checkout. If you spot a mistake, email us at{" "}
        {business.email} as soon as possible. We can change the address only before your order is dispatched.
      </p>

      <h2 id="problems">6. Late, lost or damaged deliveries</h2>
      <ul>
        <li>
          If your order has not arrived within the estimated delivery time, or tracking has not updated for several
          days, contact us and we will chase the carrier for you.
        </li>
        <li>
          If your order is lost in transit, we will send a replacement or give you a full refund, including delivery.
        </li>
        <li>
          If your order arrives damaged, please email us with your order number and photos of the item and packaging,
          ideally within {returns.damagedReportDays} days of delivery. We will send a replacement or give you a full
          refund, as explained in our <Link href="/policies/returns">Return &amp; Refund Policy</Link>.
        </li>
      </ul>

      <h2 id="contact">7. Questions</h2>
      <p>
        Questions about delivering your {name} order? Email {business.email} or call {business.phone} and include your
        order number. We reply within {business.responseTime}.
      </p>
    </PolicyLayout>
  );
}
