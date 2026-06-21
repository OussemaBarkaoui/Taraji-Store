import ProductRailScreen from "./ProductRailScreen";

export default function BestSellersFullScreen() {
  // Real best-sellers from order data — no "newest" fallback. User price sort
  // overrides the ranking inside the template.
  return <ProductRailScreen title="Best Sellers" defaultSort="best_sellers" />;
}
