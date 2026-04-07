// ── Imports ────────────────────────────────────────────────────────────────
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import ProductCard from "@/features/product/components/ProductCard";
import { StoresModal } from "@/features/store/components/StoresModal";
import { products } from "@/features/product/data/products";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { useCart } from "@/features/cart/context/CartContext";
import { BANNER_WIDTH, PROMO_CARD_GAP, PROMO_CARD_WIDTH } from "@/shared/constants/Dimensions";
import { homeScreenStyles } from "./HomeScreen.styles";
import { BLACK, DARK_RED, GOLD, RED } from "@/shared/constants/Colors";
import { BANNERS, CATEGORIES, PROMOS } from "@/lib/data/HomeScreenData";


function PromoStrip() {
  const scrollRef = useRef<ScrollView>(null);
  const currentIndex = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      currentIndex.current = (currentIndex.current + 1) % PROMOS.length;
      scrollRef.current?.scrollTo({
        x: currentIndex.current * (PROMO_CARD_WIDTH + PROMO_CARD_GAP),
        animated: true,
      });
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <ScrollView
      ref={scrollRef}
      horizontal
      showsHorizontalScrollIndicator={false}
      decelerationRate="fast"
      snapToInterval={PROMO_CARD_WIDTH + PROMO_CARD_GAP}
      snapToAlignment="start"
      contentContainerStyle={promoS.scroll}
      onMomentumScrollEnd={(e) => {
        currentIndex.current = Math.round(
          e.nativeEvent.contentOffset.x / (PROMO_CARD_WIDTH + PROMO_CARD_GAP),
        );
      }}
    >
      {PROMOS.map((promo) => (
        <TouchableOpacity
          key={promo.id}
          activeOpacity={0.88}
          style={promoS.card}
        >
          <View style={promoS.iconWrap}>
            <Text style={promoS.emoji}>{promo.icon}</Text>
          </View>
          <Text style={promoS.label}>{promo.label}</Text>
          <View style={promoS.btn}>
            <Text style={promoS.btnText}>DÉCOUVRIR</Text>
            <Text style={promoS.btnArrow}>→</Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const promoS = StyleSheet.create({
  scroll: {
    paddingHorizontal: scale(20),
    gap: PROMO_CARD_GAP,
    paddingBottom: verticalScale(4),
  },
  card: {
    width: PROMO_CARD_WIDTH,
    backgroundColor: GOLD,
    borderRadius: scale(20),
    padding: scale(20),
    justifyContent: "space-between",
    minHeight: verticalScale(175),
    elevation: 4,
    shadowColor: GOLD,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
  },
  iconWrap: {
    width: scale(60),
    height: scale(60),
    borderRadius: scale(30),
    backgroundColor: "rgba(0,0,0,0.1)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: verticalScale(8),
  },
  emoji: { fontSize: scale(30) },
  label: {
    fontSize: scale(17),
    fontWeight: "900",
    color: DARK_RED,
    letterSpacing: 0.3,
    lineHeight: scale(22),
    flex: 1,
    textTransform: "uppercase",
  },
  btn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: BLACK,
    borderRadius: scale(10),
    paddingHorizontal: scale(14),
    paddingVertical: verticalScale(10),
    marginTop: verticalScale(12),
  },
  btnText: {
    fontSize: scale(12),
    fontWeight: "900",
    color: GOLD,
    letterSpacing: 0.8,
  },
  btnArrow: { fontSize: scale(14), color: GOLD, fontWeight: "900" },
});

// ── Best Sellers Section ───────────────────────────────────────────────────
/**
 * BestSellersSection - Displays top 6 best-selling products
 */
function BestSellersSection({ onPress }: { onPress: (id: string) => void }) {
  const best = products.slice(0, 6);
  return (
    <View style={bsS.section}>
      <View style={bsS.header}>
        <View>
          <Text style={bsS.title}>Best Sellers</Text>
          <Text style={bsS.subtitle}>Most loved by fans</Text>
        </View>
        <TouchableOpacity>
          <Text style={bsS.seeAll}>See All</Text>
        </TouchableOpacity>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={bsS.scroll}
      >
        {best.map((item, i) => (
          <TouchableOpacity
            key={item.id}
            style={bsS.card}
            onPress={() => onPress(item.id)}
            activeOpacity={0.88}
          >
            <View style={[bsS.rank, i < 3 && { backgroundColor: GOLD }]}>
              <Text style={[bsS.rankText, i < 3 && { color: DARK_RED }]}>
                #{i + 1}
              </Text>
            </View>
            <Image
              source={{ uri: item.heroImage }}
              style={bsS.image}
              resizeMode="cover"
            />
            <View style={bsS.info}>
              <Text style={bsS.name} numberOfLines={2}>
                {item.title}
              </Text>
              <View style={bsS.priceRow}>
                <Text style={bsS.price}>{item.price.toFixed(2)}</Text>
                <Text style={bsS.currency}> TND</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const bsS = StyleSheet.create({
  section: { marginTop: verticalScale(24) },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: scale(20),
    marginBottom: verticalScale(12),
  },
  title: { fontSize: scale(18), fontWeight: "700", color: "#1a1a1a" },
  subtitle: { fontSize: scale(11), color: "#aaa", marginTop: verticalScale(2) },
  seeAll: { fontSize: scale(13), fontWeight: "600", color: GOLD },
  scroll: {
    paddingHorizontal: scale(20),
    gap: scale(12),
    paddingBottom: verticalScale(4),
  },
  card: {
    width: scale(148),
    backgroundColor: "#fff",
    borderRadius: scale(16),
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
  },
  rank: {
    position: "absolute",
    top: scale(8),
    left: scale(8),
    zIndex: 10,
    width: scale(28),
    height: scale(28),
    borderRadius: scale(14),
    backgroundColor: "#1a1a1a",
    alignItems: "center",
    justifyContent: "center",
  },
  rankText: { fontSize: scale(10), fontWeight: "900", color: "#fff" },
  image: { width: "100%", height: verticalScale(148) },
  info: { padding: scale(10) },
  name: {
    fontSize: scale(12),
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: verticalScale(6),
    lineHeight: scale(17),
  },
  priceRow: { flexDirection: "row", alignItems: "baseline" },
  price: { fontSize: scale(15), fontWeight: "900", color: RED },
  currency: { fontSize: scale(11), fontWeight: "600", color: RED },
});

// ── Main Screen ────────────────────────────────────────────────────────────
/**
 * HomeScreen - Main shopping home screen
 */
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
        <BestSellersSection
          onPress={(id) =>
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