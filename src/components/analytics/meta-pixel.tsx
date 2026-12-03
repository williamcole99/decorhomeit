"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { META_PIXEL_ID, trackEvent, useConsent } from "@/lib/meta-pixel";

/** Loads the Meta Pixel after the visitor accepts cookies and tracks page views. */
export function MetaPixel() {
  const consent = useConsent();
  const pathname = usePathname();
  const firstView = useRef(true);
  const enabled = Boolean(META_PIXEL_ID) && consent === "granted";

  useEffect(() => {
    if (!enabled) return;
    // The initial PageView is sent by the base code below.
    if (firstView.current) {
      firstView.current = false;
      return;
    }
    trackEvent("PageView");
  }, [pathname, enabled]);

  if (!enabled) return null;

  return (
    <Script id="meta-pixel" strategy="afterInteractive">
      {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`}
    </Script>
  );
}
