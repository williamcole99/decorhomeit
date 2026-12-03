export type ImageFormat = "landscape" | "portrait" | "square";

/**
 * An image slot. While `src` is empty, a descriptive placeholder is shown.
 * To add a real photo, put the file in /public/images and set `src`,
 * e.g. src: "/images/ribbed-vase-1.jpg".
 */
export type SiteImage = {
  /** Short, searchable description. Also used as the image alt text. */
  alt: string;
  format: ImageFormat;
  src?: string;
};

export type Category = {
  slug: string;
  name: string;
  description: string;
  image: SiteImage;
};

export type ProductDetail = {
  label: string;
  value: string;
};

export type Product = {
  /** Unique SKU. Used in the cart, checkout and Meta catalog feed. */
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  /** Price in the store currency (see siteConfig.currency). */
  price: number;
  /**
   * Only set this if the product was genuinely sold at this higher price.
   * Fake "was" prices are misleading and break Meta's commerce policies.
   */
  compareAtPrice?: number;
  shortDescription: string;
  description: string[];
  details: ProductDetail[];
  inStock: boolean;
  featured?: boolean;
  images: SiteImage[];
};
