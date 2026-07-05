import type { TFunction } from "i18next";
import type { Product } from "@/features/product/types";

/** Sentinel color used for products that have no colorVariants. */
export const DEFAULT_COLOR = "Default";

// The backend ships stock labels as English ("In Stock" | "Sold Out" |
// "Limited"). Map them to i18n keys so the UI follows the selected language.
const STOCK_LABEL_KEY: Record<string, string> = {
  "In Stock": "product.inStock",
  "Sold Out": "product.soldOut",
  Limited: "product.limited",
};

/** Localized stock label. Unknown values fall back to the raw label. */
export const stockLabelText = (
  label: string | undefined | null,
  t: TFunction,
): string => {
  if (!label) return "";
  const key = STOCK_LABEL_KEY[label];
  return key ? t(key) : label;
};

/**
 * Color names for a product card, working with both payload shapes: the slim
 * list payload (`colors: string[]`) and the full detail payload
 * (`colorVariants` keys). Returns undefined when the product has no colors.
 */
export const productColors = (
  product: Pick<Product, "colors" | "colorVariants">,
): string[] | undefined =>
  product.colors ??
  (product.colorVariants ? Object.keys(product.colorVariants) : undefined);

/** True when the product ships per-combo stock data we can act on. */
export const hasStockData = (product?: Product): boolean =>
  Array.isArray(product?.stock) && product!.stock.length > 0;

/**
 * Colors that have at least one in-stock size.
 * A color is "available" if any of its (color, *) entries has quantity > 0.
 */
export const availableColors = (product?: Product): string[] => {
  if (!product?.stock) return [];
  const map = new Map<string, number>();
  for (const e of product.stock) {
    map.set(e.color, (map.get(e.color) ?? 0) + e.quantity);
  }
  return [...map.entries()].filter(([, q]) => q > 0).map(([c]) => c);
};

/** Sizes that are in stock for a given color. */
export const availableSizesFor = (
  product: Product | undefined,
  color: string,
): string[] =>
  (product?.stock ?? [])
    .filter((e) => e.color === color && e.quantity > 0)
    .map((e) => e.size);

/**
 * Available quantity for a specific (color, size) combo.
 * Returns `null` when the product carries no per-combo stock data (so callers
 * treat it as uncapped), otherwise the quantity (0 = sold out).
 */
export const comboQuantity = (
  product: Product | undefined,
  color: string,
  size: string,
): number | null => {
  if (!hasStockData(product)) return null;
  return (
    product!.stock!.find((e) => e.color === color && e.size === size)
      ?.quantity ?? 0
  );
};

/** True when the specific (color, size) combo has stock. */
export const isCombinationInStock = (
  product: Product | undefined,
  color: string,
  size: string,
): boolean =>
  ((product?.stock ?? []).find((e) => e.color === color && e.size === size)
    ?.quantity ?? 0) > 0;

/**
 * True when no combo has any stock. Uses `stock` when present, otherwise
 * falls back to the server-derived `stockLabel`.
 */
export const isFullySoldOut = (product?: Product): boolean => {
  if (!product) return false;
  if (hasStockData(product)) return availableColors(product).length === 0;
  return product.stockLabel === "Sold Out";
};
