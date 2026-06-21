import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Modal,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { GOLD } from "@/shared/constants/Colors";
import {
  useInfiniteProducts,
} from "@/features/product/hooks/useProducts";
import { ProductGrid } from "@/features/product/components/ProductGrid";
import type { ProductFilters, ProductSort } from "@/features/product/types";
import { useFavorites } from "@/features/favorites/context/FavoritesContext";
import HomeProductCard from "@/features/home/components/HomeProductCard";
import { sectionFullScreenStyles as styles } from "./SectionFullScreen.styles";

type Props = {
  title: string;
  /** Filters merged into every query (category, limitedEdition, discounted…). */
  baseFilters?: ProductFilters;
  /** Sort applied when the user hasn't picked a price sort. */
  defaultSort?: ProductSort;
  emptyTitle?: string;
  emptySubtitle?: string;
};

/**
 * Shared full-screen product list (New Arrivals, Best Sellers, For Kids,
 * Recommended, Limited Edition, Discounts). Virtualized + paginated via
 * `useInfiniteProducts` + `ProductGrid`, so it scales to thousands of products.
 */
export default function ProductRailScreen({
  title,
  baseFilters,
  defaultSort,
  emptyTitle = "No products found",
  emptySubtitle = "Try searching for something else",
}: Props) {
  const router = useRouter();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const slideAnim = useRef(new Animated.Value(100)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState<"none" | "priceLow" | "priceHigh">("none");

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(searchQuery.trim()), 300);
    return () => clearTimeout(t);
  }, [searchQuery]);

  const userPriceSort =
    sortBy === "priceLow"
      ? ("price_asc" as const)
      : sortBy === "priceHigh"
        ? ("price_desc" as const)
        : undefined;

  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteProducts({
      ...baseFilters,
      q: debouncedQuery || undefined,
      priceMin: minPrice ? parseFloat(minPrice) : undefined,
      priceMax: maxPrice ? parseFloat(maxPrice) : undefined,
      sort: userPriceSort ?? defaultSort,
    });
  const products = data?.pages.flatMap((p) => p.items) ?? [];

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideAnim, { toValue: 0, duration: 500, useNativeDriver: true }),
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleBackPress = () => {
    Animated.parallel([
      Animated.timing(slideAnim, { toValue: 100, duration: 300, useNativeDriver: true }),
      Animated.timing(fadeAnim, { toValue: 0, duration: 300, useNativeDriver: true }),
    ]).start(() => router.back());
  };

  const resetFilters = () => {
    setMinPrice("");
    setMaxPrice("");
    setSortBy("none");
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
            <Ionicons name="chevron-back" size={scale(24)} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.screenTitle}>{title}</Text>
        </View>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={scale(18)} color="#999" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search products..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Ionicons name="close-circle" size={scale(18)} color="#999" />
            </TouchableOpacity>
          )}
          <View style={styles.searchDivider} />
          <TouchableOpacity
            style={styles.filterButton}
            onPress={() => setFilterModalVisible(true)}
          >
            <Ionicons name="options-outline" size={scale(20)} color={GOLD} />
          </TouchableOpacity>
        </View>
      </View>

      <Animated.View
        style={{
          flex: 1,
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
        }}
      >
        <ProductGrid
          products={products}
          contentContainerStyle={styles.scrollContent}
          onEndReached={() => {
            if (hasNextPage) fetchNextPage();
          }}
          loadingMore={isFetchingNextPage}
          renderCard={(product) => (
            <View style={styles.gridItem}>
              <HomeProductCard
                title={product.title}
                price={product.price}
                oldPrice={product.originalPrice}
                currency={product.currency}
                imageUri={product.thumbnail}
                colors={
                  product.colorVariants
                    ? Object.keys(product.colorVariants)
                    : undefined
                }
                stockLabel={product.stockLabel}
                badge={product.badge === "New" ? "new" : undefined}
                isFavorite={isFavorite(product.id)}
                onPressFavorite={() => {
                  if (isFavorite(product.id)) removeFavorite(product.id);
                  else addFavorite(product.id);
                }}
                onPress={() =>
                  router.push({ pathname: "/product/[id]", params: { id: product.id } })
                }
              />
            </View>
          )}
          ListEmptyComponent={
            isLoading ? (
              <View style={{ paddingVertical: verticalScale(60) }}>
                <ActivityIndicator size="large" color="#9b1917" />
              </View>
            ) : (
              <View style={styles.emptyState}>
                <Ionicons
                  name="search-outline"
                  size={scale(48)}
                  color="#ddd"
                  style={styles.emptyIcon}
                />
                <Text style={styles.emptyTitle}>{emptyTitle}</Text>
                <Text style={styles.emptySubtitle}>{emptySubtitle}</Text>
              </View>
            )
          }
        />
      </Animated.View>

      <Modal
        visible={filterModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setFilterModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.filterModal}>
            <View style={styles.filterModalHeader}>
              <Text style={styles.filterModalTitle}>Filters</Text>
              <TouchableOpacity onPress={() => setFilterModalVisible(false)}>
                <Ionicons name="close" size={scale(24)} color="#333" />
              </TouchableOpacity>
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.filterModalContent}
            >
              <View style={styles.filterSection}>
                <Text style={styles.filterSectionTitle}>Price Range</Text>
                <View style={styles.priceInputsRow}>
                  <View style={styles.priceInputWrapper}>
                    <Text style={styles.priceLabel}>Min</Text>
                    <TextInput
                      style={styles.priceInput}
                      placeholder="0"
                      placeholderTextColor="#ccc"
                      keyboardType="decimal-pad"
                      value={minPrice}
                      onChangeText={setMinPrice}
                    />
                  </View>
                  <View style={styles.priceDash}>
                    <Text style={styles.priceDashText}>-</Text>
                  </View>
                  <View style={styles.priceInputWrapper}>
                    <Text style={styles.priceLabel}>Max</Text>
                    <TextInput
                      style={styles.priceInput}
                      placeholder="999999"
                      placeholderTextColor="#ccc"
                      keyboardType="decimal-pad"
                      value={maxPrice}
                      onChangeText={setMaxPrice}
                    />
                  </View>
                </View>
              </View>

              <View style={styles.filterSection}>
                <Text style={styles.filterSectionTitle}>Sort By</Text>
                {[
                  { label: "None", value: "none" as const },
                  { label: "Price: Low to High", value: "priceLow" as const },
                  { label: "Price: High to Low", value: "priceHigh" as const },
                ].map((option) => (
                  <TouchableOpacity
                    key={option.value}
                    style={styles.sortOption}
                    onPress={() => setSortBy(option.value)}
                  >
                    <View
                      style={[
                        styles.sortRadio,
                        sortBy === option.value && styles.sortRadioActive,
                      ]}
                    >
                      {sortBy === option.value && <View style={styles.sortRadioDot} />}
                    </View>
                    <Text style={styles.sortOptionText}>{option.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>

            <View style={styles.filterModalFooter}>
              <TouchableOpacity style={styles.resetButton} onPress={resetFilters}>
                <Text style={styles.resetButtonText}>Reset</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.applyButton}
                onPress={() => setFilterModalVisible(false)}
              >
                <Text style={styles.applyButtonText}>Apply</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
