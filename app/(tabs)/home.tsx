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
import ProductCard from "../components/ProductCard";
import { StoresModal } from "../components/storesModal";
import { products } from "../../lib/data/products";
import { scale, verticalScale } from "../../lib/responsive";

// ── Constants ──────────────────────────────────────────────────────────────
const CART_ITEMS_COUNT = 4;
const { width: SCREEN_WIDTH } = Dimensions.get("window");
const BANNER_WIDTH = SCREEN_WIDTH - scale(40);
const PROMO_CARD_WIDTH = SCREEN_WIDTH * 0.62;
const PROMO_CARD_GAP = scale(12);

// Color palette
const GOLD = "#f9b418";
const DARK_RED = "#9b1917";
const RED = "#C8102E";
const BLACK = "#111";
const BG = "#f5f5f5";

// ── Data ───────────────────────────────────────────────────────────────────
const CATEGORIES = [
  { label: "All", icon: "grid-outline" as const },
  { label: "Home Kits", icon: "shirt-outline" as const },
  { label: "Training", icon: "fitness-outline" as const },
  { label: "Accessories", icon: "glasses-outline" as const },
  { label: "Lifestyle", icon: "cafe-outline" as const },
  { label: "Goalkeeper", icon: "hand-left-outline" as const },
];

const BANNERS = [
  {
    id: "1",
    title: "Champions League\nCollection",
    subtitle: "Official matchday gear — available now",
    cta: "Shop Now",
    bgColor: "#000",
    accentColor: GOLD,
  },
  {
    id: "2",
    title: "New Season\n24/25 Kits",
    subtitle: "Be the first to wear the new colors",
    cta: "Explore",
    bgColor: "#111",
    accentColor: GOLD,
  },
  {
    id: "3",
    title: "Up to 30% Off\nTraining Gear",
    subtitle: "Limited-time offer on selected items",
    cta: "View Deals",
    bgColor: "#1a1a1a",
    accentColor: GOLD,
  },
];

const PROMOS = [
  { id: "1", label: "HOME\nKITS", icon: "👕" },
  { id: "2", label: "ENFANTS ET\nBÉBÉS", icon: "🍼" },
  { id: "3", label: "ACCESSOIRES", icon: "🎽" },
  { id: "4", label: "TRAINING\nGEAR", icon: "⚡" },
  { id: "5", label: "LIFESTYLE", icon: "🏆" },
];

// ── Sub-Components ────────────────────────────────────────────────────────
/**
 * PromoStrip - Auto-scrolling promotional carousel
 */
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
  const [searchQuery, setSearchQuery] = useState("");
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
    <View style={styles.screen}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>Welcome back,</Text>
            <Text style={styles.userName}>Oussema</Text>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.headerBtn}
              onPress={() => setStoresVisible(true)}
            >
              <Ionicons
                name="storefront-outline"
                size={scale(20)}
                color="#fff"
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerBtn}>
              <Ionicons
                name="notifications-outline"
                size={scale(20)}
                color="#fff"
              />
              <View style={styles.notifDot} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.headerBtn}
              onPress={() => router.push("/cart")}
            >
              <Ionicons name="cart-outline" size={scale(20)} color="#fff" />
              {CART_ITEMS_COUNT > 0 && (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{CART_ITEMS_COUNT}</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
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
          <TouchableOpacity>
            <Ionicons name="options-outline" size={scale(20)} color={GOLD} />
          </TouchableOpacity>
        </View>

        {/* Store locator hint strip */}
        <TouchableOpacity
          style={styles.storeHint}
          onPress={() => setStoresVisible(true)}
          activeOpacity={0.8}
        >
          <View style={styles.storeHintLeft}>
            <Ionicons name="location" size={scale(13)} color={GOLD} />
            <Text style={styles.storeHintText}>
              6 big stores across Tunisia
            </Text>
          </View>
          <View style={styles.storeHintRight}>
            <Text style={styles.storeHintCta}>Find nearest</Text>
            <Ionicons name="chevron-forward" size={scale(12)} color={GOLD} />
          </View>
        </TouchableOpacity>
      </View>

      {/* ── Body ── */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesRow}
        >
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.label;
            return (
              <TouchableOpacity
                key={cat.label}
                style={[
                  styles.categoryChip,
                  isActive && styles.categoryChipActive,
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
                    styles.categoryLabel,
                    isActive && styles.categoryLabelActive,
                  ]}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Banners */}
        <View style={styles.bannerSection}>
          <Animated.ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            snapToInterval={BANNER_WIDTH + scale(12)}
            decelerationRate="fast"
            contentContainerStyle={styles.bannerScroll}
            onScroll={Animated.event(
              [{ nativeEvent: { contentOffset: { x: scrollX } } }],
              { useNativeDriver: false, listener: handleBannerScroll },
            )}
            scrollEventThrottle={16}
          >
            {BANNERS.map((banner) => (
              <View
                key={banner.id}
                style={[styles.bannerCard, { backgroundColor: banner.bgColor }]}
              >
                <View
                  style={[
                    styles.bannerAccentCircle,
                    { backgroundColor: `${banner.accentColor}20` },
                  ]}
                />
                <View
                  style={[
                    styles.bannerAccentCircleSmall,
                    { backgroundColor: `${banner.accentColor}15` },
                  ]}
                />
                <View style={styles.bannerContent}>
                  <Text style={styles.bannerTitle}>{banner.title}</Text>
                  <Text style={styles.bannerSubtitle}>{banner.subtitle}</Text>
                  <TouchableOpacity
                    style={[
                      styles.bannerCta,
                      { backgroundColor: banner.accentColor },
                    ]}
                  >
                    <Text style={[styles.bannerCtaText, { color: DARK_RED }]}>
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

          <View style={styles.dotsRow}>
            {BANNERS.map((_, i) => (
              <View
                key={i}
                style={[styles.dot, activeBanner === i && styles.dotActive]}
              />
            ))}
          </View>
        </View>

        {/* Popular Products */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>
                {selectedCategory === "All"
                  ? "Popular Products"
                  : selectedCategory}
              </Text>
              <Text style={styles.sectionSubtitle}>
                {searchFiltered.length} product
                {searchFiltered.length !== 1 ? "s" : ""} available
              </Text>
            </View>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          {searchFiltered.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="search-outline" size={scale(48)} color="#ddd" />
              <Text style={styles.emptyTitle}>No products found</Text>
              <Text style={styles.emptySubtitle}>
                Try a different search or category
              </Text>
            </View>
          ) : (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.productsScroll}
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
        <View style={styles.promoSection}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>NOS MEILLEURES OFFRES</Text>
              <Text style={styles.sectionSubtitle}>
                Faites glisser pour explorer
              </Text>
            </View>
          </View>
          <PromoStrip />
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* ── Stores Modal ── */}
      <StoresModal
        visible={storesVisible}
        onClose={() => setStoresVisible(false)}
      />
    </View>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  // Screen & Layout
  screen: { flex: 1, backgroundColor: BG },
  scrollContent: { paddingTop: verticalScale(14) },

  // Header Section
  header: {
    backgroundColor: BLACK,
    paddingTop: verticalScale(52),
    paddingHorizontal: scale(20),
    paddingBottom: verticalScale(12),
    borderBottomLeftRadius: scale(24),
    borderBottomRightRadius: scale(24),
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(14),
  },
  greeting: {
    fontSize: scale(13),
    color: "rgba(255,255,255,0.55)",
    fontWeight: "500",
  },
  userName: {
    fontSize: scale(20),
    fontWeight: "700",
    color: "#fff",
    marginTop: verticalScale(2),
  },
  headerActions: { flexDirection: "row", gap: scale(10) },
  headerBtn: {
    width: scale(38),
    height: scale(38),
    borderRadius: scale(19),
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  notifDot: {
    position: "absolute",
    top: scale(8),
    right: scale(9),
    width: scale(8),
    height: scale(8),
    borderRadius: scale(4),
    backgroundColor: "#f9b418",
    borderWidth: 1.5,
    borderColor: BLACK,
  },
  cartBadge: {
    position: "absolute",
    top: scale(6),
    right: scale(6),
    width: scale(18),
    height: scale(18),
    borderRadius: scale(9),
    backgroundColor: GOLD,
    borderWidth: 1.5,
    borderColor: BLACK,
    justifyContent: "center",
    alignItems: "center",
  },
  cartBadgeText: { fontSize: scale(10), fontWeight: "700", color: DARK_RED },

  // Search Bar
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: scale(14),
    paddingHorizontal: scale(14),
    paddingVertical: verticalScale(10),
    gap: scale(10),
    marginBottom: verticalScale(10),
  },
  searchInput: {
    flex: 1,
    fontSize: scale(14),
    color: "#fff",
    paddingVertical: 0,
  },
  searchDivider: {
    width: 1,
    height: scale(20),
    backgroundColor: "rgba(255,255,255,0.15)",
  },

  // Store Hint
  storeHint: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "rgba(249,180,24,0.12)",
    borderRadius: scale(10),
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(7),
    borderWidth: 1,
    borderColor: "rgba(249,180,24,0.25)",
  },
  storeHintLeft: { flexDirection: "row", alignItems: "center", gap: scale(6) },
  storeHintText: {
    fontSize: scale(12),
    fontWeight: "600",
    color: "rgba(255,255,255,0.8)",
  },
  storeHintRight: { flexDirection: "row", alignItems: "center", gap: scale(3) },
  storeHintCta: { fontSize: scale(12), fontWeight: "800", color: GOLD },

  // Categories
  categoriesRow: {
    paddingHorizontal: scale(20),
    gap: scale(8),
    paddingBottom: verticalScale(4),
  },
  categoryChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(6),
    paddingHorizontal: scale(14),
    paddingVertical: verticalScale(9),
    borderRadius: scale(12),
    backgroundColor: "#fff",
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
  },
  categoryChipActive: {
    backgroundColor: GOLD,
    elevation: 3,
    shadowOpacity: 0.12,
  },
  categoryLabel: { fontSize: scale(12), fontWeight: "600", color: "#777" },
  categoryLabelActive: { color: DARK_RED, fontWeight: "700" },

  // Banner Section
  bannerSection: { marginTop: verticalScale(16) },
  bannerScroll: { paddingHorizontal: scale(20) },
  bannerCard: {
    width: BANNER_WIDTH,
    borderRadius: scale(20),
    marginRight: scale(12),
    overflow: "hidden",
    position: "relative",
  },
  bannerAccentCircle: {
    position: "absolute",
    top: -scale(30),
    right: -scale(30),
    width: scale(160),
    height: scale(160),
    borderRadius: scale(80),
  },
  bannerAccentCircleSmall: {
    position: "absolute",
    bottom: -scale(20),
    left: scale(60),
    width: scale(80),
    height: scale(80),
    borderRadius: scale(40),
  },
  bannerContent: {
    padding: scale(24),
    minHeight: verticalScale(160),
    justifyContent: "center",
  },
  bannerTitle: {
    fontSize: scale(24),
    fontWeight: "800",
    color: "#fff",
    lineHeight: scale(30),
    marginBottom: verticalScale(6),
  },
  bannerSubtitle: {
    fontSize: scale(13),
    color: "rgba(255,255,255,0.7)",
    marginBottom: verticalScale(16),
    lineHeight: scale(18),
  },
  bannerCta: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: scale(18),
    paddingVertical: verticalScale(10),
    borderRadius: scale(10),
    gap: scale(6),
  },
  bannerCtaText: { fontSize: scale(13), fontWeight: "700" },
  dotsRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: verticalScale(12),
    gap: scale(6),
  },
  dot: {
    width: scale(7),
    height: scale(7),
    borderRadius: scale(4),
    backgroundColor: "#ddd",
  },
  dotActive: { width: scale(22), backgroundColor: GOLD },

  // Products Section
  section: { marginTop: verticalScale(22) },
  promoSection: { marginTop: verticalScale(28) },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: scale(20),
    marginBottom: verticalScale(12),
  },
  sectionTitle: { fontSize: scale(18), fontWeight: "700", color: "#1a1a1a" },
  sectionSubtitle: {
    fontSize: scale(11),
    color: "#aaa",
    marginTop: verticalScale(2),
  },
  seeAllText: { fontSize: scale(13), fontWeight: "600", color: GOLD },
  productsScroll: {
    paddingHorizontal: scale(12),
    paddingBottom: verticalScale(8),
  },

  // Empty State
  emptyState: { alignItems: "center", paddingVertical: verticalScale(40) },
  emptyTitle: {
    fontSize: scale(16),
    fontWeight: "600",
    color: "#999",
    marginTop: verticalScale(12),
  },
  emptySubtitle: {
    fontSize: scale(12),
    color: "#ccc",
    marginTop: verticalScale(4),
  },

  // Bottom Spacer
  bottomSpacer: { height: verticalScale(100) },
});
