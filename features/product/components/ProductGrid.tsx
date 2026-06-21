import { ReactElement } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";
import { verticalScale } from "@/shared/utils/responsive";
import type { Product } from "@/features/product/types";

type Props = {
  products: Product[];
  /** Renders a single card (caller owns the card component + its handlers). */
  renderCard: (product: Product) => ReactElement;
  /** Called when the user nears the end — wire to fetchNextPage. */
  onEndReached?: () => void;
  /** Show a footer spinner while the next page loads. */
  loadingMore?: boolean;
  ListHeaderComponent?: ReactElement | null;
  ListEmptyComponent?: ReactElement | null;
  contentContainerStyle?: StyleProp<ViewStyle>;
  columnWrapperStyle?: StyleProp<ViewStyle>;
};

/**
 * Virtualized 2-column product grid (FlatList). Renders only what's on screen,
 * so it scales to thousands of products. Pair with `useInfiniteProducts` and
 * pass `onEndReached={fetchNextPage}` + `loadingMore={isFetchingNextPage}`.
 */
export function ProductGrid({
  products,
  renderCard,
  onEndReached,
  loadingMore,
  ListHeaderComponent,
  ListEmptyComponent,
  contentContainerStyle,
  columnWrapperStyle,
}: Props) {
  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => renderCard(item)}
      numColumns={2}
      columnWrapperStyle={[styles.column, columnWrapperStyle]}
      contentContainerStyle={contentContainerStyle}
      showsVerticalScrollIndicator={false}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.5}
      ListHeaderComponent={ListHeaderComponent}
      ListEmptyComponent={ListEmptyComponent}
      ListFooterComponent={
        loadingMore ? (
          <View style={styles.footer}>
            <ActivityIndicator size="small" color="#9b1917" />
          </View>
        ) : null
      }
      // Virtualization tuning — keep memory + work bounded for big catalogues.
      initialNumToRender={8}
      maxToRenderPerBatch={8}
      windowSize={5}
      removeClippedSubviews
    />
  );
}

const styles = StyleSheet.create({
  column: { justifyContent: "space-between" },
  footer: { paddingVertical: verticalScale(20) },
});
