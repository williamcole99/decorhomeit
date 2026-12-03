"use client";

import Link from "next/link";
import { META_PIXEL_ID, setConsent, useConsent } from "@/lib/meta-pixel";
import { buttonClasses } from "@/components/ui/button";

/**
 * Non-blocking cookie notice. It never covers the page or stops navigation
 * (Meta rejects landing pages that interfere with browsing).
 * Shown only when an advertising pixel is configured.
 */
export function CookieConsent() {
  const consent = useConsent();
  if (!META_PIXEL_ID || consent !== null) return null;

  return (
    <div
      role="region"
      aria-label="Cookie notice"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-2xl border border-sand bg-ivory p-5 shadow-2xl shadow-ink/15 sm:inset-x-6 sm:bottom-6"
    >
      <p className="text-sm leading-relaxed text-ink">
        We use essential storage to run this site (for example, your cart). With your permission, we also use
        cookies, including the Meta Pixel, to measure and improve our advertising. Meta and other third parties
        may collect information from this site for ad measurement and targeting. Read our{" "}
        <Link href="/policies/privacy#cookies" className="font-semibold text-clay underline">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => setConsent("granted")} className={buttonClasses("primary", "sm")}>
          Accept
        </button>
        <button type="button" onClick={() => setConsent("denied")} className={buttonClasses("secondary", "sm")}>
          Decline
        </button>
      </div>
    </div>
  );
}

export function CookiePreferencesButton() {
  if (!META_PIXEL_ID) return null;
  return (
    <button type="button" onClick={() => setConsent(null)} className="underline hover:text-ivory">
      Cookie preferences
    </button>
  );
}
