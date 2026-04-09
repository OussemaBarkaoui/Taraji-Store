import { useRef, useState } from "react";
import {
  Animated,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import ProductCard from "@/features/product/components/ProductCard";
import PromoStrip from "@/features/home/components/PromoStrip";
import BestSellers from "@/features/home/components/BestSellers";
import { StoresModal } from "@/features/store/components/StoresModal";
import { products } from "@/features/product/data/products";
import { scale } from "@/shared/utils/responsive";
import { useCart } from "@/features/cart/context/CartContext";
import { BANNER_WIDTH } from "@/shared/constants/Dimensions";
import { homeScreenStyles } from "./HomeScreen.styles";
import { DARK_RED, GOLD } from "@/shared/constants/Colors";
import { BANNERS, CATEGORIES } from "@/shared/constants/HomeScreenData";

export default function HomeScreen() {
  const router = useRouter();
  const { cartItems } = useCart();
  const [searchQuery, setSearchQuery] = useState("");
  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeBanner, setActiveBanner] = useState(0);
  const [storesVisible, setStoresVisible] = useState(false);
  const scrollX = useRef(new Animated.Value(0)).current;

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.categories.includes(selectedCategory));

  const searchFiltered = searchQuery.trim()
    ? filteredProducts.filter((p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : filteredProducts;

  const handleBannerScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) =>
    setActiveBanner(Math.round(e.nativeEvent.contentOffset.x / BANNER_WIDTH));

  return (
    <View style={homeScreenStyles.screen}>
      {/* ── Header ── */}
      <View style={homeScreenStyles.header}>
        <View style={homeScreenStyles.headerTop}>
          {/* Logo + greeting side by side */}
          <View style={homeScreenStyles.logoSection}>
            <Image
              source={require("@/assets/headerLogo.png")}
              style={homeScreenStyles.logo}
              resizeMode="contain"
            />
            <Text style={homeScreenStyles.greeting}>Welcome back, Oussema</Text>
          </View>

          {/* Action buttons pushed to the right */}
          <View style={homeScreenStyles.headerActions}>
            <TouchableOpacity
              style={homeScreenStyles.headerBtn}
              onPress={() => setStoresVisible(true)}
            >
              <Ionicons
                name="storefront-outline"
                size={scale(20)}
                color="#fff"
              />
            </TouchableOpacity>
            <TouchableOpacity style={homeScreenStyles.headerBtn}>
              <Ionicons
                name="notifications-outline"
                size={scale(20)}
                color="#fff"
              />
              <View style={homeScreenStyles.notifDot} />
            </TouchableOpacity>
            <TouchableOpacity
              style={homeScreenStyles.headerBtn}
              onPress={() => router.push("/cart")}
            >
              <Ionicons name="cart-outline" size={scale(20)} color="#fff" />
              {cartItemCount > 0 && (
                <View style={homeScreenStyles.cartBadge}>
                  <Text style={homeScreenStyles.cartBadgeText}>{cartItemCount}</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>

        <View style={homeScreenStyles.searchBar}>
          <Ionicons name="search" size={scale(18)} color="#999" />
          <TextInput
            style={homeScreenStyles.searchInput}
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
          <View style={homeScreenStyles.searchDivider} />
          <TouchableOpacity>
            <Ionicons name="options-outline" size={scale(20)} color={GOLD} />
          </TouchableOpacity>
        </View>
      </View>

      {/* ── Body ── */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={homeScreenStyles.scrollContent}
      >
        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={homeScreenStyles.categoriesRow}
        >
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.label;
            return (
              <TouchableOpacity
                key={cat.label}
                style={[
                  homeScreenStyles.categoryChip,
                  isActive && homeScreenStyles.categoryChipActive,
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
                    homeScreenStyles.categoryLabel,
                    isActive && homeScreenStyles.categoryLabelActive,
                  ]}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Banners */}
        <View style={homeScreenStyles.bannerSection}>
          <Animated.ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            snapToInterval={BANNER_WIDTH + scale(12)}
            decelerationRate="fast"
            contentContainerStyle={homeScreenStyles.bannerScroll}
            onScroll={Animated.event(
              [{ nativeEvent: { contentOffset: { x: scrollX } } }],
              { useNativeDriver: false, listener: handleBannerScroll },
            )}
            scrollEventThrottle={16}
          >
            {BANNERS.map((banner) => (
              <View
                key={banner.id}
                style={[homeScreenStyles.bannerCard, { backgroundColor: banner.bgColor }]}
              >
                <View
                  style={[
                    homeScreenStyles.bannerAccentCircle,
                    { backgroundColor: `${banner.accentColor}20` },
                  ]}
                />
                <View
                  style={[
                    homeScreenStyles.bannerAccentCircleSmall,
                    { backgroundColor: `${banner.accentColor}15` },
                  ]}
                />
                <View style={homeScreenStyles.bannerContent}>
                  <Text style={homeScreenStyles.bannerTitle}>{banner.title}</Text>
                  <Text style={homeScreenStyles.bannerSubtitle}>{banner.subtitle}</Text>
                  <TouchableOpacity
                    style={[
                      homeScreenStyles.bannerCta,
                      { backgroundColor: banner.accentColor },
                    ]}
                  >
                    <Text style={[homeScreenStyles.bannerCtaText, { color: DARK_RED }]}>
                      {banner.cta}
                    </Text>
                    <Ionicons
                      name="arrow-forward"
                      size={scale(14)}
                      color={DARK_RED}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </Animated.ScrollView>

          <View style={homeScreenStyles.dotsRow}>
            {BANNERS.map((_, i) => (
              <View
                key={i}
                style={[homeScreenStyles.dot, activeBanner === i && homeScreenStyles.dotActive]}
              />
            ))}
          </View>
        </View>

        {/* Popular Products */}
        <View style={homeScreenStyles.section}>
          <View style={homeScreenStyles.sectionHeader}>
            <View>
              <Text style={homeScreenStyles.sectionTitle}>
                {selectedCategory === "All"
                  ? "Popular Products"
                  : selectedCategory}
              </Text>
              <Text style={homeScreenStyles.sectionSubtitle}>
                {searchFiltered.length} product
                {searchFiltered.length !== 1 ? "s" : ""} available
              </Text>
            </View>
            <TouchableOpacity>
              <Text style={homeScreenStyles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          {searchFiltered.length === 0 ? (
            <View style={homeScreenStyles.emptyState}>
              <Ionicons name="search-outline" size={scale(48)} color="#ddd" />
              <Text style={homeScreenStyles.emptyTitle}>No products found</Text>
              <Text style={homeScreenStyles.emptySubtitle}>
                Try a different search or category
              </Text>
            </View>
          ) : (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={homeScreenStyles.productsScroll}
            >
              {searchFiltered.map((item) => (
                <ProductCard
                  key={item.id}
                  title={item.title}
                  price={item.price}
                  currency={item.currency}
                  imageUri={item.heroImage}
                  stockLabel={item.stockLabel}
                  onPress={() =>
                    router.push({
                      pathname: "/product/[id]",
                      params: { id: item.id },
                    })
                  }
                />
              ))}
            </ScrollView>
          )}
        </View>

        {/* Best Sellers */}
        <BestSellers
          onPress={(id: string) =>
            router.push({ pathname: "/product/[id]", params: { id } })
          }
        />

        {/* Promos */}
        <View style={homeScreenStyles.promoSection}>
          <View style={homeScreenStyles.sectionHeader}>
            <View>
              <Text style={homeScreenStyles.sectionTitle}>NOS MEILLEURES OFFRES</Text>
              <Text style={homeScreenStyles.sectionSubtitle}>
                Faites glisser pour explorer
              </Text>
            </View>
          </View>
          <PromoStrip />
        </View>

        <View style={homeScreenStyles.bottomSpacer} />
      </ScrollView>

      {/* ── Stores Modal ── */}
      <StoresModal
        visible={storesVisible}
        onClose={() => setStoresVisible(false)}
      />
    </View>
  );
}