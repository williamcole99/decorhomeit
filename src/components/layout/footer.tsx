import Link from "next/link";
import { cacheLife } from "next/cache";
import { siteConfig } from "@/config/site";
import { companyLinks, helpLinks, legalLinks, shopLinks, type NavLink } from "@/config/navigation";
import { Container } from "@/components/ui/layout";
import { Logo } from "@/components/ui/logo";
import { formatAddress, isPlaceholder, telHref } from "@/lib/utils";
import { CookiePreferencesButton } from "@/components/analytics/cookie-consent";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

function LinkColumn({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <div>
      <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-clay-light">{title}</h2>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.href + link.label}>
            <Link href={link.href} className="text-sm text-ivory/80 hover:text-ivory hover:underline">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const { business, social, payments } = siteConfig;
  const socialLinks = Object.entries(social).filter(([, url]) => url);

  return (
    <footer className="mt-auto bg-espresso text-ivory">
      <Container className="grid gap-12 py-14 sm:py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo tone="light" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/75">{siteConfig.description}</p>

          <address className="mt-6 space-y-1 text-sm not-italic leading-relaxed text-ivory/75">
            <p className="font-semibold text-ivory">{business.legalName}</p>
            {formatAddress().map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p className="pt-2">
              Email:{" "}
              {isPlaceholder(business.email) ? (
                business.email
              ) : (
                <a href={`mailto:${business.email}`} className="hover:underline">
                  {business.email}
                </a>
              )}
            </p>
            <p>
              Phone:{" "}
              {isPlaceholder(business.phone) ? (
                business.phone
              ) : (
                <a href={telHref(business.phone)} className="hover:underline">
                  {business.phone}
                </a>
              )}
            </p>
          </address>

          {socialLinks.length > 0 && (
            <ul className="mt-6 flex gap-4 text-sm">
              {socialLinks.map(([name, url]) => (
                <li key={name}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="capitalize text-ivory/80 hover:text-ivory hover:underline">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
          <LinkColumn title="Shop" links={shopLinks} />
          <LinkColumn title="Help" links={helpLinks} />
          <LinkColumn title="Company" links={companyLinks} />
          <LinkColumn title="Legal" links={legalLinks} />
        </div>
      </Container>

      <div className="border-t border-ivory/10">
        <Container className="flex flex-col gap-3 py-6 text-xs text-ivory/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {business.legalName} ({siteConfig.domain}). All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>Payments: {payments.methods}</span>
            <CookiePreferencesButton />
          </div>
        </Container>
      </div>
    </footer>
  );
}
