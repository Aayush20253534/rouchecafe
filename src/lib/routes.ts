/**
 * Public route registry. Keep page metadata and route validation in sync
 * as additional café pages are implemented.
 */
export const PAGE_TITLES = {
  home: "Café in Prayagraj — Coffee & Food",
  about: "About Our Open-Air Café in Prayagraj",
  menu: "Explore Our Menu",
  reservation: "Request a Table in Prayagraj",
  gallery: "Open-Air Café Photos in Prayagraj",
  blog: "Journal",
  contact: "Contact & Directions — Prayag Chaupati",
  cart: "Your Cart",
  checkout: "Checkout",
} as const;

export type PageKey = keyof typeof PAGE_TITLES;

export function isPageKey(key: string): key is PageKey {
  return Object.prototype.hasOwnProperty.call(PAGE_TITLES, key);
}
