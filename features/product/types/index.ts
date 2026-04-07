export type Product = {
  id: string;
  title: string;
  price: number;
  currency: string;
  sku: string;
  stockLabel?: string;
  description: string;
  heroImage: string;
  gallery: string[];
  sizes: string[];
  categories: string[];
  collections: string[];
};
