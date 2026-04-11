import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  Image,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";
import { categoryScreenStyles } from "./CategoryScreen.styles";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { DARK_RED, GOLD } from "@/shared/constants/Colors";
import { products } from "@/features/product/data/products";
import { useFavorites } from "@/features/favorites/context/FavoritesContext";
import { CATEGORIES } from "@/shared/constants/HomeScreenData";

export default function CategoryScreen() {
  const router = useRouter();
  const { label } = useLocalSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(label || "All");
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const slideAnim = useRef(new Animated.Value(100)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;
  const [searchQuery, setSearchQuery] = useState("");
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState<"none" | "priceLow" | "priceHigh">("none");

  // Filter products by category
  const categoryProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.categories.includes(selectedCategory as string));

  // Filter by search query
  const searchFiltered = searchQuery.trim()
    ? categoryProducts.filter((p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : categoryProducts;

  // Apply price filter
  const priceFiltered = (() => {
    const min = minPrice ? parseFloat(minPrice) : 0;
    const max = maxPrice ? parseFloat(maxPrice) : Infinity;
    return searchFiltered.filter((p) => p.price >= min && p.price <= max);
  })();

  // Apply sorting
  const finalProducts = (() => {
    const sorted = [...priceFiltered];
    if (sortBy === "priceLow") {
      return sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "priceHigh") {
      return sorted.sort((a, b) => b.price - a.price);
    }
    return sorted;
  })();

  // Animation on mount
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
          <Text style={categoryScreenStyles.categoryTitle}>{selectedCategory}</Text>
        </View>
        <View style={categoryScreenStyles.searchBar}>
          <Ionicons name="search" size={scale(18)} color="#999" />
          <TextInput
            style={categoryScreenStyles.searchInput}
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
          <View style={categoryScreenStyles.searchDivider} />
          <TouchableOpacity
            style={categoryScreenStyles.filterButton}
            onPress={() => setFilterModalVisible(true)}
          >
            <Ionicons name="options-outline" size={scale(20)} color={GOLD} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Content */}
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={categoryScreenStyles.scrollContent}
        style={{
          opacity: fadeAnim,
          transform: [
            { translateY: slideAnim },
            { scale: scaleAnim },
          ],
        }}
      >
        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={categoryScreenStyles.categoriesRow}
        >
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.label;
            return (
              <TouchableOpacity
                key={cat.label}
                style={[
                  categoryScreenStyles.categoryChip,
                  isActive && categoryScreenStyles.categoryChipActive,
                ]}
                activeOpacity={0.7}
                onPress={() => setSelectedCategory(cat.label)}
              >
                <Ionicons
                  name={cat.icon}
                  size={scale(16)}
                  color={isActive ? DARK_RED : "#777"}
                />
                <Text
                  style={[
                    categoryScreenStyles.categoryLabel,
                    isActive && categoryScreenStyles.categoryLabelActive,
                  ]}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Products Grid */}
        {finalProducts.length === 0 ? (
          <View style={categoryScreenStyles.emptyState}>
            <Ionicons
              name="search-outline"
              size={scale(48)}
              color="#ddd"
              style={categoryScreenStyles.emptyIcon}
            />
            <Text style={categoryScreenStyles.emptyTitle}>
              No products found
            </Text>
            <Text style={categoryScreenStyles.emptySubtitle}>
              Try searching for something else
            </Text>
          </View>
        ) : (
          <View style={categoryScreenStyles.productsGrid}>
            {finalProducts.map((product) => (
              <TouchableOpacity
                key={product.id}
                style={categoryScreenStyles.productCard}
                activeOpacity={0.85}
                onPress={() =>
                  router.push({
                    pathname: "/product/[id]",
                    params: { id: product.id },
                  })
                }
              >
                <TouchableOpacity
                  style={categoryScreenStyles.heartBtn}
                  onPress={() => {
                    if (isFavorite(product.id)) {
                      removeFavorite(product.id);
                    } else {
                      addFavorite(product.id);
                    }
                  }}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name={isFavorite(product.id) ? "heart" : "heart-outline"}
                    size={scale(20)}
                    color={isFavorite(product.id) ? GOLD : "#fff"}
                  />
                </TouchableOpacity>
                <Image
                  source={{ uri: product.heroImage }}
                  style={categoryScreenStyles.productImage}
                  resizeMode="cover"
                />
                <View style={categoryScreenStyles.productInfo}>
                  <View>
                    <Text
                      numberOfLines={2}
                      style={categoryScreenStyles.productName}
                    >
                      {product.title}
                    </Text>
                    <Text style={categoryScreenStyles.productPrice}>
                      {product.currency} {product.price}
                    </Text>
                  </View>
                  <TouchableOpacity
                    style={categoryScreenStyles.addButton}
                    activeOpacity={0.8}
                  >
                    <Text style={categoryScreenStyles.addButtonText}>
                      Add to Cart
                    </Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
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
        <View style={categoryScreenStyles.modalOverlay}>
          <View style={categoryScreenStyles.filterModal}>
            {/* Modal Header */}
            <View style={categoryScreenStyles.filterModalHeader}>
              <Text style={categoryScreenStyles.filterModalTitle}>Filters</Text>
              <TouchableOpacity onPress={() => setFilterModalVisible(false)}>
                <Ionicons name="close" size={scale(24)} color="#333" />
              </TouchableOpacity>
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={categoryScreenStyles.filterModalContent}
            >
              {/* Price Range Filter */}
              <View style={categoryScreenStyles.filterSection}>
                <Text style={categoryScreenStyles.filterSectionTitle}>Price Range</Text>
                <View style={categoryScreenStyles.priceInputsRow}>
                  <View style={categoryScreenStyles.priceInputWrapper}>
                    <Text style={categoryScreenStyles.priceLabel}>Min</Text>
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
                    <Text style={categoryScreenStyles.priceLabel}>Max</Text>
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

              {/* Sort Options */}
              <View style={categoryScreenStyles.filterSection}>
                <Text style={categoryScreenStyles.filterSectionTitle}>Sort By</Text>
                {[
                  { label: "None", value: "none" as const },
                  { label: "Price: Low to High", value: "priceLow" as const },
                  { label: "Price: High to Low", value: "priceHigh" as const },
                ].map((option) => (
                  <TouchableOpacity
                    key={option.value}
                    style={categoryScreenStyles.sortOption}
                    onPress={() => setSortBy(option.value)}
                  >
                    <View
                      style={[
                        categoryScreenStyles.sortRadio,
                        sortBy === option.value && categoryScreenStyles.sortRadioActive,
                      ]}
                    >
                      {sortBy === option.value && (
                        <View style={categoryScreenStyles.sortRadioDot} />
                      )}
                    </View>
                    <Text style={categoryScreenStyles.sortOptionText}>{option.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>

            {/* Modal Footer */}
            <View style={categoryScreenStyles.filterModalFooter}>
              <TouchableOpacity
                style={categoryScreenStyles.resetButton}
                onPress={resetFilters}
              >
                <Text style={categoryScreenStyles.resetButtonText}>Reset</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={categoryScreenStyles.applyButton}
                onPress={() => setFilterModalVisible(false)}
              >
                <Text style={categoryScreenStyles.applyButtonText}>Apply</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}


