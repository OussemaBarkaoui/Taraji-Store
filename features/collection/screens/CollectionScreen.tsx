import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Modal,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";
import { collectionScreenStyles as s } from "./CollectionScreen.styles";
import { scale } from "@/shared/utils/responsive";
import { DARK_RED, GOLD } from "@/shared/constants/Colors";
import { products } from "@/features/product/data/products";
import { useFavorites } from "@/features/favorites/context/FavoritesContext";
import CategoryProductCard from "@/features/category/components/CategoryProductCard";

const COLLECTION_NAMES = [
  "All",
  "Afro Collection",
  "107 Anniversary",
  "Hardcore Collection",
  "Winter Collection",
  "Training Collection",
];

export default function CollectionScreen() {
  const router = useRouter();
  const { name } = useLocalSearchParams();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  const [selectedCollection, setSelectedCollection] = useState(
    (name as string) || "All",
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState<"none" | "priceLow" | "priceHigh">(
    "none",
  );

  const slideAnim = useRef(new Animated.Value(100)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

  // UI collection labels don't match the scrape's French/parent names, so each label
  // resolves to a list of keywords matched against title, categories, and collections.
  const COLLECTION_ALIASES: Record<string, string[]> = {
    "Afro Collection": ["afro"],
    "107 Anniversary": ["107", "anniversary", "retro 50"],
    "Hardcore Collection": ["hardcore"],
    "Winter Collection": ["winter", "puffer", "jacket", "jackets", "coats", "sweatshirt"],
    "Training Collection": ["training", "pre-match"],
  };

  const collectionProducts =
    selectedCollection === "All"
      ? products
      : products.filter((p) => {
          const terms = (COLLECTION_ALIASES[selectedCollection] ?? [selectedCollection])
            .map((t) => t.toLowerCase());
          const title = p.title.toLowerCase();
          return (
            terms.some((t) => title.includes(t)) ||
            p.categories.some((c) => terms.some((t) => c.toLowerCase().includes(t))) ||
            p.collections.some((c) => terms.some((t) => c.toLowerCase().includes(t)))
          );
        });

  // Filter by search
  const searchFiltered = searchQuery.trim()
    ? collectionProducts.filter((p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : collectionProducts;

  // Filter by price
  const priceFiltered = (() => {
    const min = minPrice ? parseFloat(minPrice) : 0;
    const max = maxPrice ? parseFloat(maxPrice) : Infinity;
    return searchFiltered.filter((p) => p.price >= min && p.price <= max);
  })();

  // Sort
  const finalProducts = (() => {
    const sorted = [...priceFiltered];
    if (sortBy === "priceLow") return sorted.sort((a, b) => a.price - b.price);
    if (sortBy === "priceHigh") return sorted.sort((a, b) => b.price - a.price);
    return sorted;
  })();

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
  }, []);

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

  const resetFilters = () => {
    setMinPrice("");
    setMaxPrice("");
    setSortBy("none");
  };

  return (
    <View style={s.screen}>
      {/* Header */}
      <View style={s.header}>
        <View style={s.headerTop}>
          <TouchableOpacity style={s.backButton} onPress={handleBackPress}>
            <Ionicons name="chevron-back" size={scale(24)} color="#fff" />
          </TouchableOpacity>
          <Text style={s.headerTitle} numberOfLines={1}>
            {selectedCollection === "All" ? "Collections" : selectedCollection}
          </Text>
          <Text style={s.headerCount}>
            {finalProducts.length} item{finalProducts.length !== 1 ? "s" : ""}
          </Text>
        </View>

        <View style={s.searchBar}>
          <Ionicons name="search" size={scale(18)} color="#999" />
          <TextInput
            style={s.searchInput}
            placeholder="Search in collection..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Ionicons name="close-circle" size={scale(18)} color="#999" />
            </TouchableOpacity>
          )}
          <View style={s.searchDivider} />
          <TouchableOpacity
            style={s.filterButton}
            onPress={() => setFilterModalVisible(true)}
          >
            <Ionicons name="options-outline" size={scale(20)} color={GOLD} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Content */}
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s.scrollContent}
        style={{
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
        }}
      >
        {/* Collection Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={s.chipsRow}
        >
          {COLLECTION_NAMES.map((col) => {
            const isActive = selectedCollection === col;
            return (
              <TouchableOpacity
                key={col}
                style={[s.chip, isActive && s.chipActive]}
                activeOpacity={0.7}
                onPress={() => setSelectedCollection(col)}
              >
                <Text style={[s.chipLabel, isActive && s.chipLabelActive]}>
                  {col}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Products Grid */}
        {finalProducts.length === 0 ? (
          <View style={s.emptyState}>
            <Ionicons
              name="search-outline"
              size={scale(48)}
              color="#ddd"
              style={s.emptyIcon}
            />
            <Text style={s.emptyTitle}>No products found</Text>
            <Text style={s.emptySubtitle}>
              Try a different collection or search term
            </Text>
          </View>
        ) : (
          <View style={s.productsGrid}>
            {finalProducts.map((product) => (
              <View key={product.id} style={s.gridItem}>
                <CategoryProductCard
                  title={product.title}
                  subtitle={product.collections?.[0]}
                  price={product.price}
                  currency={product.currency}
                  imageUri={product.thumbnail}
                  stockLabel={product.stockLabel}
                  badge={product.badge === "New" ? "new" : undefined}
                  isFavorite={isFavorite(product.id)}
                  onPressFavorite={() => {
                    if (isFavorite(product.id)) {
                      removeFavorite(product.id);
                    } else {
                      addFavorite(product.id);
                    }
                  }}
                  onPress={() =>
                    router.push({
                      pathname: "/product/[id]",
                      params: { id: product.id },
                    })
                  }
                />
              </View>
            ))}
          </View>
        )}
      </Animated.ScrollView>

      {/* Filter Modal */}
      <Modal
        visible={filterModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setFilterModalVisible(false)}
      >
        <View style={s.modalOverlay}>
          <View style={s.filterModal}>
            <View style={s.filterModalHeader}>
              <Text style={s.filterModalTitle}>Filters</Text>
              <TouchableOpacity onPress={() => setFilterModalVisible(false)}>
                <Ionicons name="close" size={scale(24)} color="#333" />
              </TouchableOpacity>
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={s.filterModalContent}
            >
              {/* Price Range */}
              <View style={s.filterSection}>
                <Text style={s.filterSectionTitle}>Price Range</Text>
                <View style={s.priceInputsRow}>
                  <View style={s.priceInputWrapper}>
                    <Text style={s.priceLabel}>Min</Text>
                    <TextInput
                      style={s.priceInput}
                      placeholder="0"
                      placeholderTextColor="#ccc"
                      keyboardType="decimal-pad"
                      value={minPrice}
                      onChangeText={setMinPrice}
                    />
                  </View>
                  <View style={s.priceDash}>
                    <Text style={s.priceDashText}>-</Text>
                  </View>
                  <View style={s.priceInputWrapper}>
                    <Text style={s.priceLabel}>Max</Text>
                    <TextInput
                      style={s.priceInput}
                      placeholder="999999"
                      placeholderTextColor="#ccc"
                      keyboardType="decimal-pad"
                      value={maxPrice}
                      onChangeText={setMaxPrice}
                    />
                  </View>
                </View>
              </View>

              {/* Sort */}
              <View style={s.filterSection}>
                <Text style={s.filterSectionTitle}>Sort By</Text>
                {([
                  { label: "None", value: "none" as const },
                  { label: "Price: Low to High", value: "priceLow" as const },
                  { label: "Price: High to Low", value: "priceHigh" as const },
                ]).map((option) => (
                  <TouchableOpacity
                    key={option.value}
                    style={s.sortOption}
                    onPress={() => setSortBy(option.value)}
                  >
                    <View
                      style={[
                        s.sortRadio,
                        sortBy === option.value && s.sortRadioActive,
                      ]}
                    >
                      {sortBy === option.value && (
                        <View style={s.sortRadioDot} />
                      )}
                    </View>
                    <Text style={s.sortOptionText}>{option.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>

            <View style={s.filterModalFooter}>
              <TouchableOpacity style={s.resetButton} onPress={resetFilters}>
                <Text style={s.resetButtonText}>Reset</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={s.applyButton}
                onPress={() => setFilterModalVisible(false)}
              >
                <Text style={s.applyButtonText}>Apply</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
