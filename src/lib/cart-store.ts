"use client";

import { useSyncExternalStore } from "react";

/**
 * A tiny cart store saved in the browser's localStorage.
 * Only product IDs and quantities are stored. Names and prices are always
 * read from the catalog, so the cart can never show an outdated price.
 */
export type CartLine = { id: string; quantity: number };

const STORAGE_KEY = "dhi_cart";
const MAX_QTY = 20;
const EMPTY: CartLine[] = [];

let lines: CartLine[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
    lines = Array.isArray(parsed)
      ? parsed.filter(
          (l): l is CartLine =>
            typeof l?.id === "string" && Number.isInteger(l?.quantity) && l.quantity > 0,
        )
      : EMPTY;
  } catch {
    lines = EMPTY;
  }
}

function commit(next: CartLine[]) {
  lines = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage can be unavailable (private mode); the cart still works for this visit.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== STORAGE_KEY) return;
    loaded = false;
    load();
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  load();
  return lines;
}

function getServerSnapshot() {
  return EMPTY;
}

export function useCart() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

const noopSubscribe = () => () => {};

/** False during server render and hydration, true once the browser cart is readable. */
export function useHydrated() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

export function useCartCount() {
  const cart = useCart();
  return cart.reduce((sum, l) => sum + l.quantity, 0);
}

export function addToCart(id: string, quantity = 1) {
  load();
  const existing = lines.find((l) => l.id === id);
  const next = existing
    ? lines.map((l) =>
        l.id === id ? { ...l, quantity: Math.min(l.quantity + quantity, MAX_QTY) } : l,
      )
    : [...lines, { id, quantity: Math.min(quantity, MAX_QTY) }];
  commit(next);
}

export function updateQuantity(id: string, quantity: number) {
  load();
  if (quantity <= 0) return removeFromCart(id);
  commit(lines.map((l) => (l.id === id ? { ...l, quantity: Math.min(quantity, MAX_QTY) } : l)));
}

export function removeFromCart(id: string) {
  load();
  commit(lines.filter((l) => l.id !== id));
}

export function clearCart() {
  commit(EMPTY);
}

export const CART_MAX_QTY = MAX_QTY;

/** sessionStorage key marking that the visitor was sent to the payment page. */
export const CHECKOUT_PENDING_KEY = "dhi_checkout_pending";
