"use client";

import { useSyncExternalStore } from "react";

/**
 * Meta Pixel helpers.
 * The Pixel only loads when NEXT_PUBLIC_META_PIXEL_ID is set AND the visitor
 * has accepted advertising cookies (Meta Business Tools Terms require a
 * clear notice and, in many regions, prior consent).
 */
export const META_PIXEL_ID = /^\d+$/.test(process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "")
  ? (process.env.NEXT_PUBLIC_META_PIXEL_ID as string)
  : "";

type Fbq = (...args: unknown[]) => void;
declare global {
  interface Window {
    fbq?: Fbq;
  }
}

export function trackEvent(event: string, params?: Record<string, unknown>) {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq("track", event, params);
  }
}

// ── Cookie consent store ───────────────────────────────────────────
export type Consent = "granted" | "denied" | null;
const CONSENT_KEY = "dhi_cookie_consent";
const listeners = new Set<() => void>();

function readConsent(): Consent {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function setConsent(value: Consent) {
  const previous = readConsent();
  try {
    if (value) window.localStorage.setItem(CONSENT_KEY, value);
    else window.localStorage.removeItem(CONSENT_KEY);
  } catch {
    // ignore
  }
  listeners.forEach((l) => l());
  // The Pixel cannot be unloaded once running, so reload to stop it.
  if (previous === "granted" && value === "denied") window.location.reload();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Returns "loading" during server render / hydration, then the stored choice. */
export function useConsent(): Consent | "loading" {
  return useSyncExternalStore(subscribe, readConsent, () => "loading" as const);
}
