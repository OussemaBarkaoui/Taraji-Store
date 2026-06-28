import { useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { useRouter, useLocalSearchParams } from "expo-router";
import { categoryScreenStyles } from "./CategoryScreen.styles";
import { categoryNavStyles } from "./CategoryNav.styles";
import { scale } from "@/shared/utils/responsive";
import { GOLD } from "@/shared/constants/Colors";
import { useInfiniteProducts } from "@/features/product/hooks/useProducts";
import { ProductGrid } from "@/features/product/components/ProductGrid";
import { productColors } from "@/features/product/lib/stock";
import { useFavorites } from "@/features/favorites/context/FavoritesContext";
import { useCategoryTree } from "@/features/category/hooks/useCategoryTree";
import {
  findTopLevelByName,
  subcategoryChips,
} from "@/features/category/lib/tree";
import type { CategoryNode } from "@/features/category/types";
import CategoryProductCard from "@/features/category/components/CategoryProductCard";
import CategoryProductCardSkeleton from "@/features/category/components/CategoryProductCardSkeleton";
import OfflineBanner from "@/shared/components/OfflineBanner";

export default function CategoryScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const { label } = useLocalSearchParams<{ label?: string }>();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  // Live taxonomy — admin can edit categories without an app release.
  const { data: treeData, isLoading: treeLoading } = useCategoryTree();
  const topLevels: CategoryNode[] = treeData?.items ?? [];

  const [topName, setTopName] = useState<string | null>(null);
  const [subLabel, setSubLabel] = useState<string | null>(null);

  // Resolve the active top-level: explicit selection > URL label > first.
  const top: CategoryNode | null = useMemo(() => {
    if (topLevels.length === 0) return null;
    if (topName) {
      return (
        topLevels.find((t) => t.name === topName) ??
        findTopLevelByName(topLevels, topName) ??
        topLevels[0]
      );
    }
    if (label) {
      return findTopLevelByName(topLevels, label) ?? topLevels[0];
    }
    return topLevels[0];
  }, [topLevels, topName, label]);

  const subs: CategoryNode[] = useMemo(
    () => (top ? subcategoryChips(top) : []),
    [top],
  );

  const slideAnim = useRef(new Animated.Value(20)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] =
    useState<"none" | "priceLow" | "priceHigh">("none");

  // Debounce so we don't fire a request on every keystroke.
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(searchQuery.trim()), 300);
    return () => clearTimeout(t);
  }, [searchQuery]);

  // Build the category filter (Option B — top-level tag + AND mode):
  //   - top + no sub → [topName]                 → OR/default, the top-level tag
  //   - top + sub    → [topName, subName] + AND   → must carry BOTH tags
  // No leaf expansion: every product is tagged with its top-level name, so
  // AND(top, sub) is unambiguous even when a sub name (e.g. "T-Shirts & Polos")
  // is shared across top-levels.
  const categoryNames: string[] = useMemo(() => {
    if (!top) return [];
    return subLabel ? [top.name, subLabel] : [top.name];
  }, [top, subLabel]);

  const isSearching = debouncedQuery.length > 0;
  const useAndMode = !isSearching && Boolean(subLabel);

  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteProducts({
    q: debouncedQuery || undefined,
    categories:
      !isSearching && categoryNames.length > 0 ? categoryNames : undefined,
    categoriesMode: useAndMode ? "and" : undefined,
    priceMin: minPrice ? parseFloat(minPrice) : undefined,
    priceMax: maxPrice ? parseFloat(maxPrice) : undefined,
    sort:
      sortBy === "priceLow"
        ? "price_asc"
        : sortBy === "priceHigh"
          ? "price_desc"
          : undefined,
  });
  const finalProducts = data?.pages.flatMap((p) => p.items) ?? [];
  const showOfflineBanner = isError && finalProducts.length > 0;

  // Reset sub when top changes
  const selectTop = (name: string) => {
    setTopName(name);
    setSubLabel(null);
  };

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleBackPress = () => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 20,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      router.back();
    });
  };

  const resetFilters = () => {
    setMinPrice("");
    setMaxPrice("");
    setSortBy("none");
  };

  return (
    <View style={categoryScreenStyles.screen}>
      {/* Header with Search */}
      <View style={categoryScreenStyles.header}>
        <View style={categoryScreenStyles.headerTop}>
          <TouchableOpacity
            style={categoryScreenStyles.backButton}
            onPress={handleBackPress}
          >
            <Ionicons name="chevron-back" size={scale(24)} color="#fff" />
          </TouchableOpacity>
          <Text style={categoryScreenStyles.categoryTitle}>
            {subLabel ?? top?.name ?? label ?? t("common.categories")}
          </Text>
        </View>
        <View style={categoryScreenStyles.searchBar}>
          <Ionicons name="search" size={scale(18)} color="#999" />
          <TextInput
            style={categoryScreenStyles.searchInput}
            placeholder={t("common.search")}
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Ionicons name="close-circle" size={scale(18)} color="#999" />
            </TouchableOpacity>
          )}
          <View style={categoryScreenStyles.searchDivider} />
          <TouchableOpacity
            style={categoryScreenStyles.filterButton}
            onPress={() => setFilterModalVisible(true)}
          >
            <Ionicons name="options-outline" size={scale(20)} color={GOLD} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Top-level pills */}
      <View style={categoryNavStyles.topRailWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={categoryNavStyles.topRail}
        >
          {topLevels.map((cat) => {
            const active = top?._id === cat._id;
            const tint = cat.color ?? "#777";
            return (
              <TouchableOpacity
                key={cat._id}
                activeOpacity={0.85}
                onPress={() => selectTop(cat.name)}
                style={[
                  categoryNavStyles.topPill,
                  active && {
                    backgroundColor: tint,
                    borderColor: tint,
                  },
                ]}
              >
                {cat.icon ? (
                  <Ionicons
                    name={cat.icon}
                    size={scale(15)}
                    color={active ? "#fff" : tint}
                  />
                ) : null}
                <Text
                  style={[
                    categoryNavStyles.topPillText,
                    active && categoryNavStyles.topPillTextActive,
                  ]}
                >
                  {cat.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Subcategory chips for the active top-level */}
      {top && subs.length > 0 && (() => {
        const tint = top.color ?? "#777";
        return (
        <View style={categoryNavStyles.subRailWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={categoryNavStyles.subRail}
        >
          <TouchableOpacity
            style={[
              categoryNavStyles.subChip,
              subLabel === null && {
                borderColor: tint,
                backgroundColor: tint + "22",
              },
            ]}
            onPress={() => setSubLabel(null)}
          >
            <Text
              style={[
                categoryNavStyles.subChipText,
                subLabel === null && { color: tint, fontWeight: "700" },
              ]}
            >
              {t("common.all")}
            </Text>
          </TouchableOpacity>
          {subs.map((chip) => {
            const active = subLabel === chip.name;
            return (
              <TouchableOpacity
                key={chip._id}
                style={[
                  categoryNavStyles.subChip,
                  active && {
                    borderColor: tint,
                    backgroundColor: tint + "22",
                  },
                ]}
                onPress={() => setSubLabel(chip.name)}
              >
                <Text
                  numberOfLines={1}
                  style={[
                    categoryNavStyles.subChipText,
                    active && { color: tint, fontWeight: "700" },
                  ]}
                >
                  {chip.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
        </View>
        );
      })()}

      {showOfflineBanner && <OfflineBanner />}

      {/* Content — virtualized + paginated grid (scales to 1000s of products) */}
      <Animated.View
        style={{ flex: 1, opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
      >
        <ProductGrid
          products={finalProducts}
          contentContainerStyle={categoryScreenStyles.scrollContent}
          onEndReached={() => {
            if (hasNextPage) fetchNextPage();
          }}
          loadingMore={isFetchingNextPage}
          renderCard={(product) => (
            <View style={categoryScreenStyles.gridItem}>
              <CategoryProductCard
                title={product.title}
                price={product.price}
                oldPrice={product.originalPrice}
                currency={product.currency}
                imageUri={product.thumbnail}
                colors={productColors(product)}
                isFavorite={isFavorite(product.id)}
                onPressFavorite={() => {
                  if (isFavorite(product.id)) removeFavorite(product.id);
                  else addFavorite(product.id);
                }}
                onPress={() =>
                  router.push({
                    pathname: "/product/[id]",
                    params: { id: product.id },
                  })
                }
              />
            </View>
          )}
          ListEmptyComponent={
            isLoading || treeLoading ? (
              <View style={categoryScreenStyles.productsGrid}>
                {Array.from({ length: 6 }).map((_, i) => (
                  <View key={`sk-${i}`} style={categoryScreenStyles.gridItem}>
                    <CategoryProductCardSkeleton />
                  </View>
                ))}
              </View>
            ) : (
              <View style={categoryScreenStyles.emptyState}>
                <Ionicons
                  name="search-outline"
                  size={scale(48)}
                  color="#ddd"
                  style={categoryScreenStyles.emptyIcon}
                />
                <Text style={categoryScreenStyles.emptyTitle}>
                  {t("home.noProductsFound")}
                </Text>
                <Text style={categoryScreenStyles.emptySubtitle}>
                  {t("home.tryDifferentCategory")}
                </Text>
              </View>
            )
          }
        />
      </Animated.View>

      {/* Filter Modal */}
      <Modal
        visible={filterModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setFilterModalVisible(false)}
      >
        <View style={categoryScreenStyles.modalOverlay}>
          <View style={categoryScreenStyles.filterModal}>
            <View style={categoryScreenStyles.filterModalHeader}>
              <Text style={categoryScreenStyles.filterModalTitle}>
                {t("home.filters")}
              </Text>
              <TouchableOpacity onPress={() => setFilterModalVisible(false)}>
                <Ionicons name="close" size={scale(24)} color="#333" />
              </TouchableOpacity>
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={categoryScreenStyles.filterModalContent}
            >
              <View style={categoryScreenStyles.filterSection}>
                <Text style={categoryScreenStyles.filterSectionTitle}>
                  {t("home.priceRange")}
                </Text>
                <View style={categoryScreenStyles.priceInputsRow}>
                  <View style={categoryScreenStyles.priceInputWrapper}>
                    <Text style={categoryScreenStyles.priceLabel}>{t("home.min")}</Text>
                    <TextInput
                      style={categoryScreenStyles.priceInput}
                      placeholder="0"
                      placeholderTextColor="#ccc"
                      keyboardType="decimal-pad"
                      value={minPrice}
                      onChangeText={setMinPrice}
                    />
                  </View>
                  <View style={categoryScreenStyles.priceDash}>
                    <Text style={categoryScreenStyles.priceDashText}>-</Text>
                  </View>
                  <View style={categoryScreenStyles.priceInputWrapper}>
                    <Text style={categoryScreenStyles.priceLabel}>{t("home.max")}</Text>
                    <TextInput
                      style={categoryScreenStyles.priceInput}
                      placeholder="999999"
                      placeholderTextColor="#ccc"
                      keyboardType="decimal-pad"
                      value={maxPrice}
                      onChangeText={setMaxPrice}
                    />
                  </View>
                </View>
              </View>

              <View style={categoryScreenStyles.filterSection}>
                <Text style={categoryScreenStyles.filterSectionTitle}>
                  {t("home.sortBy")}
                </Text>
                {[
                  { label: t("home.sortNone"), value: "none" as const },
                  { label: t("home.sortLow"), value: "priceLow" as const },
                  { label: t("home.sortHigh"), value: "priceHigh" as const },
                ].map((option) => (
                  <TouchableOpacity
                    key={option.value}
                    style={categoryScreenStyles.sortOption}
                    onPress={() => setSortBy(option.value)}
                  >
                    <View
                      style={[
                        categoryScreenStyles.sortRadio,
                        sortBy === option.value &&
                          categoryScreenStyles.sortRadioActive,
                      ]}
                    >
                      {sortBy === option.value && (
                        <View style={categoryScreenStyles.sortRadioDot} />
                      )}
                    </View>
                    <Text style={categoryScreenStyles.sortOptionText}>
                      {option.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>

            <View style={categoryScreenStyles.filterModalFooter}>
              <TouchableOpacity
                style={categoryScreenStyles.resetButton}
                onPress={resetFilters}
              >
                <Text style={categoryScreenStyles.resetButtonText}>{t("common.reset")}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={categoryScreenStyles.applyButton}
                onPress={() => setFilterModalVisible(false)}
              >
                <Text style={categoryScreenStyles.applyButtonText}>{t("common.apply")}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
