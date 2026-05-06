import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
  Keyboard,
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
import { useProducts } from "@/features/product/hooks/useProducts";
import { scale } from "@/shared/utils/responsive";
import { useCart } from "@/features/cart/context/CartContext";
import { useFavorites } from "@/features/favorites/context/FavoritesContext";
import { BANNER_WIDTH } from "@/shared/constants/Dimensions";
import { homeScreenStyles } from "./HomeScreen.styles";
import { DARK_RED, GOLD } from "@/shared/constants/Colors";
import { BANNERS, CATEGORIES } from "@/shared/constants/HomeScreenData";
import ForKids from "../components/ForKids";
import NewArrival from "../components/NewArrival";
import Collections from "../components/Collections";

export default function HomeScreen() {
  const router = useRouter();
  const { cartItems } = useCart();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const [searchQuery, setSearchQuery] = useState("");
  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const [activeBanner, setActiveBanner] = useState(0);
  const [storesVisible, setStoresVisible] = useState(false);
  const scrollX = useRef(new Animated.Value(0)).current;

  // Debounce the search query 300ms before firing the API.
  const [debouncedQuery, setDebouncedQuery] = useState("");
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(searchQuery.trim()), 300);
    return () => clearTimeout(t);
  }, [searchQuery]);

  const { data: searchData } = useProducts(
    debouncedQuery ? { q: debouncedQuery, limit: 50 } : { limit: 12 },
  );
  const searchFiltered = searchData?.items ?? [];
  const recommended = searchFiltered.slice(0, 6);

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
              onPress={() => router.push("/(tabs)/cart")}
            >
              <Ionicons name="cart-outline" size={scale(20)} color="#fff" />
              {cartItemCount > 0 && (
                <View style={homeScreenStyles.cartBadge}>
                  <Text style={homeScreenStyles.cartBadgeText}>
                    {cartItemCount}
                  </Text>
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
        </View>
      </View>

      {/* Search Results Dropdown */}
      {searchQuery.length > 0 && (
        <View style={homeScreenStyles.searchDropdown}>
          {/* Search header */}
          <View style={homeScreenStyles.searchDropdownHeader}>
            <Ionicons name="search" size={scale(14)} color={GOLD} />
            <Text style={homeScreenStyles.searchDropdownHeaderText}>
              {searchFiltered.length} result
              {searchFiltered.length !== 1 ? "s" : ""} for "{searchQuery}"
            </Text>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={homeScreenStyles.searchResultsContainer}
            keyboardShouldPersistTaps="handled"
          >
            {searchFiltered.length > 0 ? (
              searchFiltered.slice(0, 8).map((product, index) => (
                <TouchableOpacity
                  key={product.id}
                  style={[
                    homeScreenStyles.searchResultItem,
                    index === Math.min(searchFiltered.length, 8) - 1 &&
                      homeScreenStyles.searchResultItemLast,
                  ]}
                  activeOpacity={0.6}
                  onPress={() => {
                    Keyboard.dismiss();
                    setSearchQuery("");
                    router.push({
                      pathname: "/product/[id]",
                      params: { id: product.id },
                    });
                  }}
                >
                  <View style={homeScreenStyles.searchResultImageWrap}>
                    <Image
                      source={{ uri: product.thumbnail }}
                      style={homeScreenStyles.searchResultImage}
                      resizeMode="cover"
                    />
                  </View>
                  <View style={homeScreenStyles.searchResultInfo}>
                    <Text
                      style={homeScreenStyles.searchResultTitle}
                      numberOfLines={1}
                    >
                      {product.title}
                    </Text>
                    <Text
                      style={homeScreenStyles.searchResultCategory}
                      numberOfLines={1}
                    >
                      {product.categories?.[0] ?? "Product"}
                    </Text>
                    <Text style={homeScreenStyles.searchResultPrice}>
                      {product.price.toFixed(2)} {product.currency}
                    </Text>
                  </View>
                  <View style={homeScreenStyles.searchResultArrow}>
                    <Ionicons
                      name="chevron-forward"
                      size={scale(16)}
                      color="#ccc"
                    />
                  </View>
                </TouchableOpacity>
              ))
            ) : (
              <View style={homeScreenStyles.searchEmptyState}>
                <View style={homeScreenStyles.searchEmptyIcon}>
                  <Ionicons
                    name="search-outline"
                    size={scale(32)}
                    color="#ccc"
                  />
                </View>
                <Text style={homeScreenStyles.searchEmptyTitle}>
                  No products found
                </Text>
                <Text style={homeScreenStyles.searchEmptySubtitle}>
                  Try searching with different keywords
                </Text>
              </View>
            )}
          </ScrollView>

          {/* Quick action footer */}
          {searchFiltered.length > 8 && (
            <TouchableOpacity style={homeScreenStyles.searchFooter}>
              <Text style={homeScreenStyles.searchFooterText}>
                View all {searchFiltered.length} results
              </Text>
              <Ionicons name="arrow-forward" size={scale(14)} color={GOLD} />
            </TouchableOpacity>
          )}
        </View>
      )}

      {/* ── Body ── */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={homeScreenStyles.scrollContent}
      >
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
                style={[
                  homeScreenStyles.bannerCard,
                  { backgroundColor: banner.bgColor },
                ]}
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
                  <Text style={homeScreenStyles.bannerTitle}>
                    {banner.title}
                  </Text>
                  <Text style={homeScreenStyles.bannerSubtitle}>
                    {banner.subtitle}
                  </Text>
                  <TouchableOpacity
                    style={[
                      homeScreenStyles.bannerCta,
                      { backgroundColor: banner.accentColor },
                    ]}
                  >
                    <Text
                      style={[
                        homeScreenStyles.bannerCtaText,
                        { color: DARK_RED },
                      ]}
                    >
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
                style={[
                  homeScreenStyles.dot,
                  activeBanner === i && homeScreenStyles.dotActive,
                ]}
              />
            ))}
          </View>
        </View>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={homeScreenStyles.categoriesRowUnderBanner}
        >
          {CATEGORIES.map((cat) => {
            return (
              <TouchableOpacity
                key={cat.label}
                style={homeScreenStyles.categoryChip}
                activeOpacity={0.7}
                onPress={() => {
                  router.push({
                    pathname: "/category/[label]",
                    params: { label: cat.label },
                  });
                }}
              >
                <Ionicons name={cat.icon} size={scale(16)} color="#777" />
                <Text style={homeScreenStyles.categoryLabel}>{cat.label}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* New Arrival — freshest drops first */}
        <NewArrival
          onPress={(id: string) =>
            router.push({ pathname: "/product/[id]", params: { id } })
          }
          onSeeAll={() => router.push("/newArrival")}
        />

        {/* Promos — grab attention with deals early */}
        <View style={homeScreenStyles.promoSection}>
          <View style={homeScreenStyles.sectionHeader}>
            <View>
              <Text style={homeScreenStyles.sectionTitle}>
                Our Best Promos
              </Text>
              <Text style={homeScreenStyles.sectionSubtitle}>
                Don't miss out on our exclusive offers
              </Text>
            </View>
          </View>
          <PromoStrip />
        </View>

        {/* Best Sellers — social proof */}
        <BestSellers
          onPress={(id: string) =>
            router.push({ pathname: "/product/[id]", params: { id } })
          }
          onSeeAll={() => router.push("/bestSellers")}
        />

        {/* Recommanded for you — personalized picks */}
        <View style={homeScreenStyles.section}>
          <View style={homeScreenStyles.sectionHeader}>
            <View>
              <Text style={homeScreenStyles.sectionTitle}>
                Recommanded for you
              </Text>
              <Text style={homeScreenStyles.sectionSubtitle}>
                {recommended.length} product
                {recommended.length !== 1 ? "s" : ""} available
              </Text>
            </View>
            <TouchableOpacity>
              <Text style={homeScreenStyles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          {recommended.length === 0 ? (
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
              {recommended.map((item) => (
                <ProductCard
                  key={item.id}
                  title={item.title}
                  price={item.price}
                  oldPrice={item.originalPrice}
                  currency={item.currency}
                  imageUri={item.thumbnail}
                  badge={item.badge === "New" ? "new" : undefined}
                  stockLabel={item.stockLabel}
                  colors={item.colorVariants ? Object.keys(item.colorVariants) : undefined}
                  isFavorite={isFavorite(item.id)}
                  onPressFavorite={() => {
                    if (isFavorite(item.id)) {
                      removeFavorite(item.id);
                    } else {
                      addFavorite(item.id);
                    }
                  }}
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

        {/* Collections — themed browsing */}
        <Collections
          onPressCollection={(name) =>
            router.push({
              pathname: "/collection/[name]",
              params: { name },
            })
          }
        />

        {/* For Kids — niche segment, last */}
        <ForKids
          onPress={(id: string) =>
            router.push({ pathname: "/product/[id]", params: { id } })
          }
          onSeeAll={() => router.push("/forKids")}
        />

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
