import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { formatAddress } from "@/lib/utils";
import { PolicyLayout } from "@/components/ui/policy-layout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses and protects your personal information.`,
  alternates: { canonical: "/policies/privacy" },
};

export default function PrivacyPolicyPage() {
  const { name, url, business, payments } = siteConfig;
  const address = formatAddress().join(", ");
  return (
    <PolicyLayout
      title="Privacy Policy"
      href="/policies/privacy"
      intro={`This policy explains what personal information ${name} collects, why we collect it, and the choices and rights you have.`}
    >
      <h2 id="who-we-are">1. Who we are</h2>
      <p>
        {name} ({url}) is an online shop run by <strong>{business.legalName}</strong>, {address}. We are the
        &quot;controller&quot; of your personal information under the UK General Data Protection Regulation (UK GDPR)
        and the Data Protection Act 2018. In this policy, &quot;we&quot;, &quot;us&quot; and &quot;our&quot; mean{" "}
        {business.legalName}. You can contact us about privacy at {business.email}.
      </p>

      <h2 id="information-we-collect">2. Information we collect</h2>
      <h3>Information you give us</h3>
      <ul>
        <li>Contact details, such as your name, email address and phone number.</li>
        <li>Delivery and billing addresses.</li>
        <li>Order details, such as the products you buy and your order history.</li>
        <li>Anything you send us when you contact customer support.</li>
      </ul>
      <h3>Payment information</h3>
      <p>
        Payments are processed by {payments.provider}. Your card details are entered directly with {payments.provider}{" "}
        and are never stored on our systems. We receive limited information, such as the payment status and the last
        four digits of your card, to manage your order.
      </p>
      <h3>Information collected automatically</h3>
      <p>
        When you visit our website, we and our service providers may collect information such as your IP address,
        browser type, device information, pages viewed, referring website and the date and time of your visit. Some of
        this is collected using cookies and similar technologies (see section 5).
      </p>

      <h2 id="how-we-use">3. How we use your information, and our lawful bases</h2>
      <ul>
        <li>
          <strong>To process and deliver your orders</strong>, including payments, delivery and returns (performance
          of a contract).
        </li>
        <li>
          <strong>To send order confirmations, delivery updates and replies</strong> to your questions (performance of
          a contract and legitimate interests).
        </li>
        <li>
          <strong>To run, secure and improve our website</strong> and prevent fraud (legitimate interests).
        </li>
        <li>
          <strong>To measure and improve our advertising</strong>, only if you accept advertising cookies (consent).
        </li>
        <li>
          <strong>To keep accounting and tax records</strong> (legal obligation).
        </li>
      </ul>
      <p>
        We only send marketing emails if you have opted in, and you can unsubscribe at any time using the link in each
        email.
      </p>

      <h2 id="sharing">4. Who we share your information with</h2>
      <p>We share personal information only as needed to run our business:</p>
      <ul>
        <li>
          <strong>Service providers</strong> who process information on our behalf, such as {payments.provider}{" "}
          (payments), our delivery carriers, our website hosting provider and our email provider.
        </li>
        <li>
          <strong>Advertising partners</strong>, such as Meta Platforms, as described in section 5, but only if you
          accept advertising cookies.
        </li>
        <li>
          <strong>Authorities</strong>, when we are legally required to, or to protect our rights, customers or others.
        </li>
      </ul>
      <p>We do not sell your personal information.</p>

      <h2 id="cookies">5. Cookies, the Meta Pixel and advertising</h2>
      <p>
        <strong>Essential storage.</strong> We use your browser&apos;s local storage to remember the items in your
        cart. This is strictly necessary for the shop to work and does not track you on other websites.
      </p>
      <p>
        <strong>Advertising and measurement (only with your consent).</strong> If you accept advertising cookies, we
        use the Meta Pixel, a tool provided by Meta Platforms Ireland Ltd. and Meta Platforms, Inc. It helps us
        understand how people use our website after seeing our ads on Facebook and Instagram, and helps us show
        relevant ads. Meta acts as a joint controller with us for this data collection.
      </p>
      <p>
        Third parties, including Meta, may use cookies, web beacons and other storage technologies to collect or
        receive information from our website and elsewhere on the internet, and use that information to provide
        measurement services and to target ads. This information may include the pages you view, the products you add
        to your cart and the purchases you make, together with technical information such as your IP address and
        browser details.
      </p>
      <h3>Your choices</h3>
      <ul>
        <li>
          Choose &quot;Accept&quot; or &quot;Decline&quot; in the cookie notice on our website. You can change your
          choice at any time using the &quot;Cookie preferences&quot; link at the bottom of every page.
        </li>
        <li>
          You can opt out of the collection and use of information for ad targeting at{" "}
          <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener noreferrer">
            www.youronlinechoices.eu
          </a>{" "}
          or{" "}
          <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener noreferrer">
            www.aboutads.info/choices
          </a>
          .
        </li>
        <li>
          You can manage the ads you see on Facebook and Instagram in your{" "}
          <a href="https://www.facebook.com/adpreferences" target="_blank" rel="noopener noreferrer">
            Meta ad preferences
          </a>
          . Meta&apos;s own data practices are explained in the{" "}
          <a href="https://www.facebook.com/privacy/policy" target="_blank" rel="noopener noreferrer">
            Meta Privacy Policy
          </a>
          .
        </li>
        <li>You can also block or delete cookies in your browser settings.</li>
      </ul>

      <h2 id="retention">6. How long we keep information</h2>
      <p>
        We keep order and payment records for six years to meet UK tax and accounting rules. We keep other
        information only for as long as we need it for the purposes above, then delete or anonymise it.
      </p>

      <h2 id="your-rights">7. Your rights</h2>
      <p>Under UK data protection law, you have the right to:</p>
      <ul>
        <li>ask for a copy of the personal information we hold about you;</li>
        <li>ask us to correct or delete your information;</li>
        <li>object to, or ask us to restrict, how we use your information;</li>
        <li>withdraw your consent at any time, where we rely on consent;</li>
        <li>ask us to transfer your information to another organisation.</li>
      </ul>
      <p>
        To make a request, email {business.email}. We will respond within one month. If you are unhappy with how we
        handle your information, you can complain to the Information Commissioner&apos;s Office (ICO) at{" "}
        <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer">
          ico.org.uk
        </a>
        , although we would appreciate the chance to put things right first.
      </p>

      <h2 id="security">8. Security</h2>
      <p>
        Our website uses HTTPS encryption, and payments are handled by {payments.provider}. No system is completely
        secure, but we take appropriate measures to protect your information.
      </p>

      <h2 id="international">9. International transfers</h2>
      <p>
        Some of our service providers, including Meta and {payments.provider}, may process information outside the UK.
        Where they do, appropriate safeguards are in place, such as the UK International Data Transfer Agreement or
        an adequacy decision.
      </p>

      <h2 id="children">10. Children</h2>
      <p>
        Our shop is not intended for children, and you must be at least 18 to place an order. We do not knowingly
        collect personal information from children under 13.
      </p>

      <h2 id="changes">11. Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The &quot;Last updated&quot; date at the top shows when it was
        last changed.
      </p>

      <h2 id="contact">12. Contact us</h2>
      <p>
        Questions about this policy or your personal information? Email {business.email}, call {business.phone},
        write to {business.legalName}, {address}, or visit our <Link href="/contact">contact page</Link>.
      </p>
    </PolicyLayout>
  );
}
