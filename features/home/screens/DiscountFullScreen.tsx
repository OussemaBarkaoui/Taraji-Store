import ProductRailScreen from "./ProductRailScreen";

export default function DiscountFullScreen() {
  return (
    <ProductRailScreen
      title="On Discount"
      baseFilters={{ discounted: true }}
      emptyTitle="No discounts right now"
      emptySubtitle="Deals are coming — check back soon"
    />
  );
}
