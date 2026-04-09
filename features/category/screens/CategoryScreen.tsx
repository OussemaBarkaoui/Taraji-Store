import { useEffect, useRef, useState } from "react";
import {
  Animated,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  Image,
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

  // Filter products by category
  const categoryProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.categories.includes(selectedCategory as string));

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

  return (
    <View style={categoryScreenStyles.screen}>
      {/* Header */}
      <View style={categoryScreenStyles.header}>
        <View style={categoryScreenStyles.headerLeft}>
          <TouchableOpacity
            style={categoryScreenStyles.backButton}
            onPress={handleBackPress}
          >
            <Ionicons name="chevron-back" size={scale(24)} color="#fff" />
          </TouchableOpacity>
          <Text style={categoryScreenStyles.categoryTitle}>{selectedCategory}</Text>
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
        {categoryProducts.length === 0 ? (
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
            {categoryProducts.map((product) => (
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
    </View>
  );
}
