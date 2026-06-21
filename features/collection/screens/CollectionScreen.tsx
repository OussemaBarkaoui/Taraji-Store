import { useEffect, useMemo, useRef, useState } from "react";
import { Animated, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

import { collectionScreenStyles as s } from "./CollectionScreen.styles";
import { useInfiniteProducts } from "@/features/product/hooks/useProducts";
import { ProductGrid } from "@/features/product/components/ProductGrid";
import { useFavorites } from "@/features/favorites/context/FavoritesContext";
import CategoryProductCard from "@/features/category/components/CategoryProductCard";

import OfflineBanner from "@/shared/components/OfflineBanner";
import CollectionHeader from "../components/CollectionHeader";
import CollectionChips from "../components/CollectionChips";
import CollectionEmptyState from "../components/CollectionEmptyState";
import CollectionFilterModal, {
  type SortOption,
} from "../components/CollectionFilterModal";
import CollectionHero from "../components/CollectionHero";
import { useCollections } from "../hooks/useCollections";

const ALL_LABEL = "All";

export default function CollectionScreen() {
  const router = useRouter();
  const { name } = useLocalSearchParams<{ name?: string }>();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  // Live taxonomy — the chip row + hero metadata both come from this.
  const { data: collections = [], isLoading: collectionsLoading } =
    useCollections();

  // The URL param can be the collection name OR slug — match either.
  // We store the selection as the canonical name, with `ALL_LABEL` as the
  // sentinel for the unfiltered view.
  const initialSelection = useMemo(() => {
    if (!name) return ALL_LABEL;
    const lower = name.toLowerCase();
    const match = collections.find(
      (c) => c.name.toLowerCase() === lower || c.slug.toLowerCase() === lower,
    );
    return match?.name ?? name;
  }, [name, collections]);

  const [selectedCollection, setSelectedCollection] =
    useState<string>(initialSelection);

  // If the param was unresolvable on first render but resolves once
  // `useCollections` hydrates, swap in the canonical name.
  useEffect(() => {
    if (selectedCollection === initialSelection) return;
    if (initialSelection !== ALL_LABEL) {
      setSelectedCollection(initialSelection);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialSelection]);

  // Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("none");

  // The chip labels — "All" sentinel + each live collection's name.
  const chipNames = useMemo(
    () => [ALL_LABEL, ...collections.map((c) => c.name)] as const,
    [collections],
  );

  // The active collection's full doc — for the hero.
  const activeCollection = useMemo(
    () =>
      selectedCollection === ALL_LABEL
        ? undefined
        : collections.find((c) => c.name === selectedCollection),
    [collections, selectedCollection],
  );

  // ── Enter / exit animation ────────────────────────────────────
  const slideAnim = useRef(new Animated.Value(100)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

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
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, [slideAnim, fadeAnim, scaleAnim]);

  const handleBackPress = () => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 100,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => router.back());
  };

  // ── Data ──────────────────────────────────────────────────────
  // Backend now resolves `?collection=NAME` server-side against the
  // curated Collection's productIds. No client-side filtering needed.
  const {
    data,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteProducts({
    q: searchQuery.trim() || undefined,
    collection:
      selectedCollection !== ALL_LABEL ? selectedCollection : undefined,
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
  const totalCount = data?.pages[0]?.total ?? finalProducts.length;
  const showOfflineBanner = isError && finalProducts.length > 0;

  const resetFilters = () => {
    setMinPrice("");
    setMaxPrice("");
    setSortBy("none");
  };

  return (
    <View style={s.screen}>
      <CollectionHeader
        selectedCollection={selectedCollection}
        count={totalCount}
        searchQuery={searchQuery}
        onChangeSearch={setSearchQuery}
        onClearSearch={() => setSearchQuery("")}
        onPressBack={handleBackPress}
        onPressFilter={() => setFilterModalVisible(true)}
      />

      {showOfflineBanner && <OfflineBanner />}

      <Animated.View
        style={{
          flex: 1,
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
        }}
      >
        <ProductGrid
          products={finalProducts}
          contentContainerStyle={s.scrollContent}
          onEndReached={() => {
            if (hasNextPage) fetchNextPage();
          }}
          loadingMore={isFetchingNextPage}
          ListHeaderComponent={
            <>
              {activeCollection ? (
                <CollectionHero
                  imageUrl={activeCollection.imageUrl}
                  name={activeCollection.name}
                  description={activeCollection.description}
                  productCount={activeCollection.productCount}
                />
              ) : null}
              <CollectionChips
                names={chipNames}
                selected={selectedCollection}
                onSelect={setSelectedCollection}
              />
            </>
          }
          ListEmptyComponent={<CollectionEmptyState />}
          renderCard={(product) => (
            <View style={s.gridItem}>
              <CategoryProductCard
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
        />
      </Animated.View>

      <CollectionFilterModal
        visible={filterModalVisible}
        onClose={() => setFilterModalVisible(false)}
        minPrice={minPrice}
        maxPrice={maxPrice}
        onChangeMin={setMinPrice}
        onChangeMax={setMaxPrice}
        sortBy={sortBy}
        onChangeSort={setSortBy}
        onReset={resetFilters}
      />
    </View>
  );
}
