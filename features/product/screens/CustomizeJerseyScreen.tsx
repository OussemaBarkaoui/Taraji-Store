import { useCallback, useMemo, useState } from "react";
import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { scale } from "@/shared/utils/responsive";
import { products } from "@/features/product/data/products";
import { useCart } from "@/features/cart/context/CartContext";
import {
  customizeStyles as styles,
  GOLD,
  DARK_RED,
  SCREEN_WIDTH,
} from "./CustomizeJerseyScreen.styles";

const QUICK_NUMBERS = ["7", "10", "14", "23", "99"];
const CUSTOMIZATION_FEE = 25;
const CAF_BADGE_FEE = 15;

// Arc geometry for name across shoulders
function ArcName({ name }: { name: string }) {
  const letters = name.split("");
  const count = letters.length;

  // Arc params: total arc angle spreads with more letters
  const totalArc = Math.min(count * 5, 40); // degrees
  const radius = SCREEN_WIDTH * 0.38;

  const positions = useMemo(() => {
    return letters.map((_, i) => {
      const angle =
        count === 1
          ? 0
          : -totalArc / 2 + (i / (count - 1)) * totalArc;
      const rad = (angle * Math.PI) / 180;
      // Y offset creates the arc curve (higher at edges, lower in center)
      const yOffset = radius - radius * Math.cos(rad);
      return { angle, yOffset };
    });
  }, [count, totalArc, radius, letters]);

  return (
    <View style={styles.arcContainer}>
      {letters.map((letter, i) => (
        <Text
          key={`${i}-${letter}`}
          style={[
            styles.arcLetter,
            {
              transform: [
                { translateY: positions[i].yOffset },
                { rotate: `${positions[i].angle}deg` },
              ],
            },
          ]}
        >
          {letter}
        </Text>
      ))}
    </View>
  );
}

export default function CustomizeJerseyScreen() {
  const { productId } = useLocalSearchParams<{ productId: string }>();
  const router = useRouter();
  const { addToCart } = useCart();
  const product = products.find((p) => p.id === productId);

  const [playerName, setPlayerName] = useState("");
  const [playerNumber, setPlayerNumber] = useState("");
  const [nameFocused, setNameFocused] = useState(false);
  const [numberFocused, setNumberFocused] = useState(false);
  const [cafBadgeEnabled, setCafBadgeEnabled] = useState(false);

  const displayName = playerName.trim() || "YOUR NAME";
  const displayNumber = playerNumber || "00";

  const basePrice = product?.price ?? 0;
  const hasCustomization =
    playerName.trim().length > 0 || playerNumber.length > 0;
  const totalPrice =
    basePrice +
    (hasCustomization ? CUSTOMIZATION_FEE : 0) +
    (cafBadgeEnabled ? CAF_BADGE_FEE : 0);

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
    setCafBadgeEnabled(false);
  }, []);

  const handleAddToCart = useCallback(() => {
    if (!product) return;
    const customName = playerName.trim();
    const customNum = playerNumber;
    const customLabel =
      customName || customNum
        ? ` (${[customName, customNum ? `#${customNum}` : ""].filter(Boolean).join(" ")})`
        : "";

    addToCart({
      productId: product.id,
      size: product.sizes[0] ?? "TU",
      color: `Custom${customLabel}`,
      quantity: 1,
    });

    if (router.canGoBack()) router.back();
    else router.replace("/(tabs)/home");
  }, [addToCart, product, playerName, playerNumber, router]);

  const goBack = useCallback(() => {
    if (router.canGoBack()) router.back();
    else router.replace("/(tabs)/home");
  }, [router]);

  if (!product) {
    return (
      <View
        style={[
          styles.screen,
          { alignItems: "center", justifyContent: "center" },
        ]}
      >
        <Text style={{ color: "#fff", fontSize: scale(16) }}>
          Product not found
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={goBack}>
          <Ionicons name="arrow-back" size={scale(20)} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Customize Jersey</Text>
        <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
          <Text style={styles.resetText}>Reset</Text>
        </TouchableOpacity>
      </View>

      {/* ── Jersey Preview ── */}
      <View style={styles.jerseySection}>
        <LinearGradient
          colors={[GOLD + "30", DARK_RED + "20", "transparent"]}
          style={styles.jerseyGlow}
        />

        {/* Back jersey with name + number */}
        <View style={styles.jerseyBackWrap}>
          <Image
            source={require("@/assets/taraji-jersey-back.png")}
            style={styles.jerseyImage}
            resizeMode="contain"
          />
          <View style={styles.jerseyNameOverlay}>
            <ArcName name={displayName} />
            <Text style={styles.jerseyNumberText}>{displayNumber}</Text>
          </View>
        </View>

        {/* Side jersey with optional CAF badge */}
        <View style={styles.jerseySideWrap}>
          <Image
            source={require("@/assets/taraji-jersey-side.png")}
            style={styles.jerseySideImage}
            resizeMode="contain"
          />
          {cafBadgeEnabled && (
            <View style={styles.cafBadgeWrap}>
              <Image
                source={require("@/assets/caf-logo.png")}
                style={styles.cafBadge}
                resizeMode="contain"
              />
            </View>
          )}
        </View>
      </View>

      {/* ── Form Panel ── */}
      <View style={styles.formPanel}>
        <View style={styles.dragHandle} />

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.formScrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Player Name */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Player Name</Text>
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
                placeholder="Enter name"
                placeholderTextColor="#ccc"
                value={playerName}
                onChangeText={(t) => setPlayerName(t.slice(0, 14))}
                onFocus={() => setNameFocused(true)}
                onBlur={() => setNameFocused(false)}
                maxLength={14}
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
              Max 14 characters ({14 - playerName.length} left)
            </Text>
          </View>

          {/* Player Number */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Player Number</Text>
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

          {/* CAF Badge Toggle */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => setCafBadgeEnabled((prev) => !prev)}
            style={[
              styles.cafToggleRow,
              cafBadgeEnabled && styles.cafToggleRowActive,
            ]}
          >
            <View style={styles.cafToggleLeft}>
              <View style={styles.cafToggleIcon}>
                <Image
                  source={require("@/assets/caf-logo.png")}
                  style={styles.cafToggleIconImage}
                  resizeMode="contain"
                />
              </View>
              <View style={styles.cafToggleInfo}>
                <Text style={styles.cafToggleTitle}>
                  CAF Champions League Badge
                </Text>
                <Text style={styles.cafToggleSub}>
                  Sleeve patch ·{" "}
                  <Text style={styles.cafToggleFee}>
                    +{CAF_BADGE_FEE.toFixed(2)} TND
                  </Text>
                </Text>
              </View>
            </View>
            <View
              style={[
                styles.toggleTrack,
                cafBadgeEnabled && styles.toggleTrackActive,
              ]}
            >
              <View
                style={[
                  styles.toggleThumb,
                  { alignSelf: cafBadgeEnabled ? "flex-end" : "flex-start" },
                ]}
              />
            </View>
          </TouchableOpacity>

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

          {(hasCustomization || cafBadgeEnabled) && (
            <View style={[styles.previewBadge, { marginTop: scale(8) }]}>
              <Ionicons
                name="pricetag-outline"
                size={scale(16)}
                color={GOLD}
              />
              <Text style={styles.previewBadgeText}>
                Extras:{" "}
                <Text style={styles.previewBadgeHighlight}>
                  +
                  {(
                    (hasCustomization ? CUSTOMIZATION_FEE : 0) +
                    (cafBadgeEnabled ? CAF_BADGE_FEE : 0)
                  ).toFixed(2)}{" "}
                  {product.currency}
                </Text>
              </Text>
            </View>
          )}
        </ScrollView>
      </View>

      {/* ── Bottom CTA ── */}
      <View style={styles.bottomBar}>
        <View style={styles.priceCol}>
          <Text style={styles.priceLabel}>Total</Text>
          <Text style={styles.priceValue}>
            {totalPrice.toFixed(2)}{" "}
            <Text style={styles.priceCurrency}>{product.currency}</Text>
          </Text>
        </View>
        <TouchableOpacity
          style={styles.addToCartBtn}
          activeOpacity={0.85}
          onPress={handleAddToCart}
        >
          <Ionicons name="cart-outline" size={scale(18)} color={DARK_RED} />
          <Text style={styles.addToCartText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
