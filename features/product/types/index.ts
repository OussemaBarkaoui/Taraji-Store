export type ColorVariant = {
  heroImage: string;
  gallery: string[];
};

export type Product = {
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  currency: string;
  sku: string;
  badge?: string;
  stockLabel?: "In Stock" | "Sold Out" | "Limited";
  description: string;
  thumbnail: string;
  heroImage: string;
  gallery: string[];
  colorVariants?: Record<string, ColorVariant>;
  sizes: string[];
  categories: string[];
  collections: string[];
};
