import { siteConfig } from "@/config/site";
import { cn, formatAddress, isPlaceholder, telHref } from "@/lib/utils";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from "./icons";

/** Business contact block, reused on the contact, about and policy pages. */
export function ContactDetails({ className }: { className?: string }) {
  const { business } = siteConfig;
  const rows = [
    {
      icon: MailIcon,
      label: "Email",
      value: business.email,
      href: isPlaceholder(business.email) ? undefined : `mailto:${business.email}`,
    },
    {
      icon: PhoneIcon,
      label: "Phone",
      value: business.phone,
      href: isPlaceholder(business.phone) ? undefined : telHref(business.phone),
    },
    { icon: PinIcon, label: "Business address", value: formatAddress().join(", ") },
    { icon: ClockIcon, label: "Support hours", value: business.hours },
  ];

  return (
    <dl className={cn("grid gap-5 sm:grid-cols-2", className)}>
      {rows.map(({ icon: Icon, label, value, href }) => (
        <div key={label} className="flex gap-3">
          <Icon className="mt-0.5 h-5 w-5 shrink-0 text-clay" />
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-stone">{label}</dt>
            <dd className="mt-1 text-sm text-ink">
              {href ? (
                <a href={href} className="font-semibold hover:text-clay hover:underline">
                  {value}
                </a>
              ) : (
                value
              )}
            </dd>
          </div>
        </div>
      ))}
    </dl>
  );
}
