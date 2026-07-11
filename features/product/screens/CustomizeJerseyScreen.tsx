import { useCallback, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { useLocalSearchParams, useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { scale } from "@/shared/utils/responsive";
import { useProduct, useProducts } from "@/features/product/hooks/useProducts";
import { useCart } from "@/features/cart/context/CartContext";
import {
  customizeStyles as styles,
  GOLD,
  DARK_RED,
} from "./CustomizeJerseyScreen.styles";
import { RED } from "@/shared/constants/Colors";

const QUICK_NUMBERS = ["7", "10", "14", "23", "99"];
const CUSTOMIZATION_FEE = 25;

const DIGIT_IMAGES: Record<string, any> = {
  "0": require("@/assets/customization/numbers/0.png"),
  "1": require("@/assets/customization/numbers/1.png"),
  "2": require("@/assets/customization/numbers/2.png"),
  "3": require("@/assets/customization/numbers/3.png"),
  "4": require("@/assets/customization/numbers/4.png"),
  "5": require("@/assets/customization/numbers/5.png"),
  "6": require("@/assets/customization/numbers/6.png"),
  "7": require("@/assets/customization/numbers/7.png"),
  "8": require("@/assets/customization/numbers/8.png"),
  "9": require("@/assets/customization/numbers/9.png"),
};

function JerseyNumber({ number }: { number: string }) {
  const digits = number.split("");
  return (
    <View style={styles.jerseyNumberRow}>
      {digits.map((d, i) => (
        <Image
          key={`${i}-${d}`}
          source={DIGIT_IMAGES[d]}
          style={styles.jerseyDigitImage}
          resizeMode="contain"
        />
      ))}
    </View>
  );
}

function JerseyName({ name }: { name: string }) {
  const count = name.length;
  const base = scale(count <= 8 ? 18 : 18 - (count - 7));
  const fontSize = Platform.OS === "ios" ? base * 1.4 : base;

  return (
    <Text style={[styles.jerseyNameText, { fontSize }]}>{name}</Text>
  );
}

export default function CustomizeJerseyScreen() {
  const { t: tr } = useTranslation();
  const { productId } = useLocalSearchParams<{ productId: string }>();
  const router = useRouter();
  const { addToCart } = useCart();

  // The customize flow always targets the ADULT home jersey (player-name/
  // number personalization on the senior kit). If we got here via a specific
  // product link we use that id; otherwise (the home-screen card) we look up
  // a Home Kits product and customize that — fetching a small batch and
  // picking the first NON-kids one client-side, since "Home Kits" also
  // matches kids' jerseys (tagged "Kids"/"Kids & Babies" too) and picking
  // blindly can hand a customer a kids-sized jersey to "personalize".
  const fallback = useProducts({ categories: ["Home Kits"], limit: 20 });
  const fallbackId =
    fallback.data?.items?.find(
      (p) => !p.categories?.some((c) => c === "Kids" || c === "Kids & Babies"),
    )?.id ?? fallback.data?.items?.[0]?.id;
  const effectiveId = productId ?? fallbackId;
  const productQuery = useProduct(effectiveId);
  const product = productQuery.data;
  const isLoading =
    (!productId && fallback.isLoading) ||
    productQuery.isLoading ||
    (!effectiveId && !fallback.isError);

  const [playerName, setPlayerName] = useState("");
  const [playerNumber, setPlayerNumber] = useState("");
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] ?? "");
  const [nameFocused, setNameFocused] = useState(false);
  const [numberFocused, setNumberFocused] = useState(false);
  const [showBack, setShowBack] = useState(true);
  const [cafBadge, setCafBadge] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const toastAnim = useRef(new Animated.Value(0)).current;

  const showAddedToast = useCallback(() => {
    setToastVisible(true);
    Animated.sequence([
      Animated.timing(toastAnim, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }),
      Animated.delay(1800),
      Animated.timing(toastAnim, {
        toValue: 0,
        duration: 220,
        useNativeDriver: true,
      }),
    ]).start(() => setToastVisible(false));
  }, [toastAnim]);

  const displayName = playerName.trim() || "";
  const displayNumber = playerNumber || "";

  const basePrice = product?.price ?? 0;
  const hasCustomization =
    playerName.trim().length > 0 || playerNumber.length > 0;
  const totalPrice =
    basePrice + (hasCustomization ? CUSTOMIZATION_FEE : 0);

  const incrementNumber = useCallback(() => {
    setPlayerNumber((prev) => {
      const n = Math.min(99, (parseInt(prev, 10) || 0) + 1);
      return String(n);
    });
  }, []);

  const decrementNumber = useCallback(() => {
    setPlayerNumber((prev) => {
      const n = Math.max(0, (parseInt(prev, 10) || 0) - 1);
      return n === 0 ? "" : String(n);
    });
  }, []);

  const handleReset = useCallback(() => {
    setPlayerName("");
    setPlayerNumber("");
    setSelectedSize(product?.sizes[0] ?? "");
    setCafBadge(false);
  }, []);

  const buildCartItem = useCallback(() => {
    if (!product) return null;
    // Server sets `customizationFee` + `nonRefundable` — we just send the
    // shape it needs to create the line.
    return {
      productId: product.id,
      size: selectedSize || (product.sizes[0] ?? "TU"),
      color: Object.keys(product.colorVariants ?? {})[0] ?? "Default",
      quantity: 1,
      isCustom: true as const,
      customization: {
        playerName: playerName.trim(),
        playerNumber,
        cafBadge,
      },
    };
  }, [product, playerName, playerNumber, selectedSize, cafBadge]);

  const handleAddToCart = useCallback(() => {
    const item = buildCartItem();
    if (!item) return;
    addToCart(item);
    handleReset();
    showAddedToast();
  }, [buildCartItem, addToCart, handleReset, showAddedToast]);

  const handleBuyNow = useCallback(() => {
    if (!product) return;
    router.push({
      pathname: "/custom-checkout",
      params: {
        productId: product.id,
        playerName: playerName.trim(),
        playerNumber,
        selectedSize: selectedSize || (product.sizes[0] ?? "TU"),
      },
    });
  }, [product, playerName, playerNumber, selectedSize, router]);

  const goBack = useCallback(() => {
    if (router.canGoBack()) router.back();
    else router.replace("/(tabs)/home");
  }, [router]);

  if (isLoading) {
    return (
      <View
        style={[
          styles.screen,
          { alignItems: "center", justifyContent: "center" },
        ]}
      >
        <ActivityIndicator size="large" color={GOLD} />
      </View>
    );
  }

  if (!product) {
    return (
      <View
        style={[
          styles.screen,
          { alignItems: "center", justifyContent: "center" },
        ]}
      >
        <Text style={{ color: "#fff", fontSize: scale(16) }}>
          {tr("product.notFound")}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      {/* ── Added-to-cart toast ── */}
      {toastVisible && (
        <Animated.View
          pointerEvents="box-none"
          style={[
            styles.toast,
            {
              opacity: toastAnim,
              transform: [
                {
                  translateY: toastAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-20, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <Ionicons name="checkmark-circle" size={scale(20)} color="#fff" />
          <Text style={styles.toastText}>{tr("product.addedToCart")}</Text>
          <TouchableOpacity
            style={styles.toastLink}
            onPress={() => router.push("/(tabs)/cart")}
          >
            <Text style={styles.toastLinkText}>{tr("product.view")}</Text>
          </TouchableOpacity>
        </Animated.View>
      )}

      {/* ── Header ── */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={goBack}>
          <Ionicons name="arrow-back" size={scale(20)} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{tr("product.customizeJersey")}</Text>
        <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
          <Text style={styles.resetText}>{tr("product.reset")}</Text>
        </TouchableOpacity>
      </View>

      {/* ── Jersey Preview ── */}
      <View style={styles.jerseySection}>
        <LinearGradient
          colors={[GOLD + "30", DARK_RED + "20", "transparent"]}
          style={styles.jerseyGlow}
        />

        <View style={styles.jerseyBackWrap}>
          <Image
            source={
              cafBadge
                ? require("@/assets/customization/caf-jersey/home-wd-back+CAF.png")
                : require("@/assets/customization/jerseys/home-wd-back (1).png")
            }
            style={[styles.jerseyImage, styles.jerseyImageStacked, { opacity: showBack ? 1 : 0 }]}
            resizeMode="contain"
          />
          <Image
            source={
              cafBadge
                ? require("@/assets/customization/caf-jersey/home-wd-front+CAF.png")
                : require("@/assets/customization/jerseys/home-wd-front (1).png")
            }
            style={[styles.jerseyImage, styles.jerseyImageStacked, { opacity: showBack ? 0 : 1 }]}
            resizeMode="contain"
          />
          {showBack && (
            <View style={styles.jerseyNameOverlay}>
              <JerseyName name={displayName} />
              <JerseyNumber number={displayNumber} />
            </View>
          )}
        </View>

        <TouchableOpacity
          style={styles.flipBtn}
          onPress={() => setShowBack((prev) => !prev)}
          activeOpacity={0.7}
        >
          <Ionicons name="sync-outline" size={scale(18)} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* ── Form Panel ── */}
      <KeyboardAvoidingView
        style={styles.formPanel}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={0}
      >
        <View style={styles.dragHandle} />

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.formScrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Player Name */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>{tr("product.playerName")}</Text>
            <View
              style={[
                styles.inputWrap,
                nameFocused && styles.inputWrapFocused,
              ]}
            >
              <Ionicons
                name="person-outline"
                size={scale(18)}
                color={nameFocused ? GOLD : "#bbb"}
              />
              <TextInput
                style={styles.input}
                placeholder={tr("product.enterName")}
                placeholderTextColor="#ccc"
                value={playerName}
                onChangeText={(t) => setPlayerName(t.slice(0, 12))}
                onFocus={() => setNameFocused(true)}
                onBlur={() => setNameFocused(false)}
                maxLength={12}
                autoCapitalize="characters"
              />
              {playerName.length > 0 && (
                <TouchableOpacity onPress={() => setPlayerName("")}>
                  <Ionicons
                    name="close-circle"
                    size={scale(18)}
                    color="#ccc"
                  />
                </TouchableOpacity>
              )}
            </View>
            <Text style={styles.inputHint}>
              {tr("product.maxChars", { count: 12 - playerName.length })}
            </Text>
          </View>

          {/* Player Number */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>{tr("product.playerNumber")}</Text>
            <View style={styles.numberRow}>
              <View
                style={[
                  styles.numberInputWrap,
                  numberFocused && styles.numberInputWrapFocused,
                ]}
              >
                <Ionicons
                  name="shirt-outline"
                  size={scale(18)}
                  color={numberFocused ? GOLD : "#bbb"}
                />
                <TextInput
                  style={styles.numberInput}
                  placeholder="00"
                  placeholderTextColor="#ddd"
                  value={playerNumber}
                  onChangeText={(t) => {
                    const num = t.replace(/[^0-9]/g, "").slice(0, 2);
                    setPlayerNumber(num);
                  }}
                  onFocus={() => setNumberFocused(true)}
                  onBlur={() => setNumberFocused(false)}
                  keyboardType="number-pad"
                  maxLength={2}
                />
              </View>
              <View style={styles.numberBtnCol}>
                <TouchableOpacity
                  style={[
                    styles.numberBtn,
                    playerNumber !== "99" && styles.numberBtnActive,
                  ]}
                  onPress={incrementNumber}
                >
                  <Ionicons
                    name="chevron-up"
                    size={scale(14)}
                    color={playerNumber !== "99" ? DARK_RED : "#aaa"}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.numberBtn,
                    playerNumber.length > 0 && styles.numberBtnActive,
                  ]}
                  onPress={decrementNumber}
                >
                  <Ionicons
                    name="chevron-down"
                    size={scale(14)}
                    color={playerNumber.length > 0 ? DARK_RED : "#aaa"}
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Quick number picks */}
            <View style={styles.quickNumbersRow}>
              {QUICK_NUMBERS.map((num) => (
                <TouchableOpacity
                  key={num}
                  style={[
                    styles.quickNumberChip,
                    playerNumber === num && styles.quickNumberChipActive,
                  ]}
                  onPress={() =>
                    setPlayerNumber((prev) => (prev === num ? "" : num))
                  }
                >
                  <Text
                    style={[
                      styles.quickNumberText,
                      playerNumber === num && styles.quickNumberTextActive,
                    ]}
                  >
                    {num}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Jersey Size */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>{tr("product.size")}</Text>
            <View style={styles.sizeRow}>
              {product.sizes.map((size) => (
                <TouchableOpacity
                  key={size}
                  style={[
                    styles.sizeChip,
                    selectedSize === size && styles.sizeChipActive,
                  ]}
                  onPress={() => setSelectedSize(size)}
                >
                  <Text
                    style={[
                      styles.sizeChipText,
                      selectedSize === size && styles.sizeChipTextActive,
                    ]}
                  >
                    {size}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Champions League Badge Toggle */}
          <View style={styles.inputGroup}>
            <TouchableOpacity
              style={styles.badgeToggleRow}
              activeOpacity={0.8}
              onPress={() => setCafBadge((prev) => !prev)}
            >
              <Image
                source={require("@/assets/caf-logo.png")}
                style={styles.badgeToggleLogo}
                resizeMode="contain"
              />
              <View style={styles.badgeToggleTextCol}>
                <Text style={styles.badgeToggleTitle}>
                  {tr("product.championsBadge")}
                </Text>
                <Text style={styles.badgeToggleSubtitle}>
                  {tr("product.championsBadgeSub")}
                </Text>
              </View>
              <View
                style={[
                  styles.badgeSwitch,
                  cafBadge && styles.badgeSwitchActive,
                ]}
              >
                <View
                  style={[
                    styles.badgeSwitchThumb,
                    cafBadge && styles.badgeSwitchThumbActive,
                  ]}
                />
              </View>
            </TouchableOpacity>
          </View>

          {/* Preview Summary */}
          <View style={styles.previewBadge}>
            <Ionicons name="eye-outline" size={scale(16)} color="#999" />
            <Text style={styles.previewBadgeText}>
              <Text style={styles.previewBadgeHighlight}>{displayName}</Text>
              {"  ·  #"}
              <Text style={styles.previewBadgeHighlight}>
                {displayNumber}
              </Text>
            </Text>
          </View>

          {hasCustomization && (
            <View style={[styles.previewBadge, { marginTop: scale(8) }]}>
              <Ionicons
                name="pricetag-outline"
                size={scale(16)}
                color={GOLD}
              />
              <Text style={styles.previewBadgeText}>
                {tr("product.extras")}{" "}
                <Text style={styles.previewBadgeHighlight}>
                  +{CUSTOMIZATION_FEE.toFixed(2)} {product.currency}
                </Text>
              </Text>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>

      {/* ── Bottom CTA ── */}
      <View style={styles.bottomBar}>
        <View style={styles.priceCol}>
          <Text style={styles.priceLabel}>{tr("product.total")}</Text>
          <Text style={styles.priceValue}>
            {totalPrice.toFixed(2)}{" "}
            <Text style={styles.priceCurrency}>{product.currency}</Text>
          </Text>
        </View>
        <View style={styles.ctaCol}>
          <TouchableOpacity
            style={[styles.addToCartBtn, !hasCustomization && styles.ctaDisabled]}
            activeOpacity={0.85}
            onPress={handleAddToCart}
            disabled={!hasCustomization}
          >
            <Ionicons
              name="cart-outline"
              size={scale(16)}
              color={hasCustomization ? DARK_RED : "#999"}
            />
            <Text
              style={[
                styles.addToCartText,
                !hasCustomization && styles.ctaDisabledText,
              ]}
            >
              {tr("product.addToCart")}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.buyNowBtn, !hasCustomization && styles.ctaDisabled]}
            activeOpacity={0.85}
            onPress={handleBuyNow}
            disabled={!hasCustomization}
          >
            <Text
              style={[
                styles.buyNowText,
                !hasCustomization && styles.ctaDisabledText,
              ]}
            >
              {tr("product.buyNow")}
            </Text>
            <Ionicons
              name="arrow-forward"
              size={scale(14)}
              color={hasCustomization ? RED : "#999"}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
