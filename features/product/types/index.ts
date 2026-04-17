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
  stockLabel?: string;
  description: string;
  heroImage: string;
  gallery: string[];
  colorVariants?: Record<string, ColorVariant>;
  sizes: string[];
  categories: string[];
  collections: string[];
};
