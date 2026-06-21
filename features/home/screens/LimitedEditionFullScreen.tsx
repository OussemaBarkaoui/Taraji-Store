import ProductRailScreen from "./ProductRailScreen";

export default function LimitedEditionFullScreen() {
  return (
    <ProductRailScreen
      title="Limited Edition"
      baseFilters={{ limitedEdition: true }}
      emptyTitle="No limited editions right now"
      emptySubtitle="Check back soon for exclusive drops"
    />
  );
}
