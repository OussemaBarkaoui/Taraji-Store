import { useCallback, useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
  Keyboard,
  NativeScrollEvent,
  NativeSyntheticEvent,
  RefreshControl,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import ProductCard from "@/features/product/components/ProductCard";
import ProductCardSkeleton from "@/features/product/components/ProductCardSkeleton";
import PromoStrip from "@/features/home/components/PromoStrip";
import BestSellers from "@/features/home/components/BestSellers";
import { StoresModal } from "@/features/store/components/StoresModal";
import { useProducts } from "@/features/product/hooks/useProducts";
import { scale } from "@/shared/utils/responsive";
import { useCart } from "@/features/cart/context/CartContext";
import { useAuthStore } from "@/features/auth/store/authStore";
import { useFavorites } from "@/features/favorites/context/FavoritesContext";
import { useNotificationsInbox } from "@/features/notifications/store/notificationsInbox";
import { BANNER_WIDTH } from "@/shared/constants/Dimensions";
import { homeScreenStyles } from "./HomeScreen.styles";
import { DARK_RED, GOLD } from "@/shared/constants/Colors";
import { BANNERS, CATEGORIES } from "@/shared/constants/HomeScreenData";
import HomeShortcuts from "@/features/home/components/HomeShortcuts";
import OfflineBanner from "@/shared/components/OfflineBanner";
import BannerCarousel from "@/features/banner/components/BannerCarousel";
import EventBanner from "@/features/event/components/EventBanner";
import ForKids from "../components/ForKids";
import NewArrival from "../components/NewArrival";
import Collections from "../components/Collections";

export default function HomeScreen() {
  const router = useRouter();
  const { cartItems } = useCart();
  const firstName = useAuthStore((s) => s.user?.firstName);
  const userId =
    useAuthStore(
      (s) => (s.user as { _id?: string; id?: string } | null)?._id,
    ) ??
    useAuthStore(
      (s) => (s.user as { _id?: string; id?: string } | null)?.id,
    ) ??
    "";
  const hasUnreadNotifs = useNotificationsInbox((s) =>
    s.notifications.some((n) => n.userId === userId && !n.read),
  );
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const [searchQuery, setSearchQuery] = useState("");
  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const [activeBanner, setActiveBanner] = useState(0);
  const [storesVisible, setStoresVisible] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const scrollX = useRef(new Animated.Value(0)).current;
  const queryClient = useQueryClient();

  // Pull-to-refresh — force a refetch of every home query (banners, promos,
  // events, products, collections, categories…) regardless of stale time, so
  // backend changes show without reloading the whole app.
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await queryClient.invalidateQueries();
    } finally {
      setRefreshing(false);
    }
  }, [queryClient]);

  // Debounce the search query 300ms before firing the API.
  const [debouncedQuery, setDebouncedQuery] = useState("");
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(searchQuery.trim()), 300);
    return () => clearTimeout(t);
  }, [searchQuery]);

  const {
    data: searchData,
    isLoading: searchLoading,
    isError: searchError,
  } = useProducts(
    debouncedQuery ? { q: debouncedQuery, limit: 50 } : { limit: 12 },
  );
  const searchFiltered = searchData?.items ?? [];
  const recommended = searchFiltered.slice(0, 6);

  // Offline with cached catalog data → keep rendering it, just flag it.
  const showOfflineBanner = searchError && searchFiltered.length > 0;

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
            <Text style={homeScreenStyles.greeting}>
              {firstName ? `Welcome back, ${firstName}` : "Welcome back"}
            </Text>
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
            <TouchableOpacity
              style={homeScreenStyles.headerBtn}
              onPress={() => router.push("/notifications")}
            >
              <Ionicons
                name="notifications-outline"
                size={scale(20)}
                color="#fff"
              />
              {hasUnreadNotifs && <View style={homeScreenStyles.notifDot} />}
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

      {showOfflineBanner && <OfflineBanner />}

      {/* ── Body ── */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={homeScreenStyles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#9b1917"
            colors={["#9b1917"]}
          />
        }
      >
        {/* Banners — image-only, auto-swiping carousel from /banners */}
        <BannerCarousel />

        {/* Active match event — banner with countdown + 2× points badge.
            Renders nothing when no event is in its live window. */}
        <EventBanner />

        {/* Shortcuts — Shop by Category + Customize Your Jersey */}
        <HomeShortcuts />

        {/* New Arrival — freshest drops first */}
        <NewArrival
          onPress={(id: string) =>
            router.push({ pathname: "/product/[id]", params: { id } })
          }
          onSeeAll={() => router.push("/newArrival")}
        />

        {/* Promos — grab attention with deals early. Self-contained: renders
            its own header from /promos and hides when none are active. */}
        <PromoStrip />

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
            <TouchableOpacity onPress={() => router.push("/recommended")}>
              <Text style={homeScreenStyles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          {recommended.length === 0 ? (
            searchLoading ? (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={homeScreenStyles.productsScroll}
              >
                {Array.from({ length: 4 }).map((_, i) => (
                  <ProductCardSkeleton key={`rec-sk-${i}`} />
                ))}
              </ScrollView>
            ) : (
              <View style={homeScreenStyles.emptyState}>
                <Ionicons name="search-outline" size={scale(48)} color="#ddd" />
                <Text style={homeScreenStyles.emptyTitle}>No products found</Text>
                <Text style={homeScreenStyles.emptySubtitle}>
                  Try a different search or category
                </Text>
              </View>
            )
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
