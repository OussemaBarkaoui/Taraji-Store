import { Ionicons } from "@expo/vector-icons";
import { useRef } from "react";
import {
  Animated,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import {
  moderateScale,
  responsiveFontSize,
  scale,
  verticalScale,
  vw,
} from "@/shared/utils/responsive";

export type ProductCardProps = {
  title: string;
  price: number | string;
  currency?: string;
  imageUri: string;
  stockLabel?: string;
  isFavorite?: boolean;
  onPressFavorite?: () => void;
  onPress?: () => void;
};

export default function ProductCard({
  title,
  price,
  currency = "TND",
  imageUri,
  stockLabel,
  isFavorite = false,
  onPressFavorite,
  onPress,
}: ProductCardProps) {
  const formattedPrice =
    typeof price === "number" ? price.toFixed(2) : String(price);

  const scaleAnim = useRef(new Animated.Value(1)).current;

  const onPressIn = () =>
    Animated.spring(scaleAnim, {
      toValue: 0.965,
      useNativeDriver: true,
      damping: 15,
      stiffness: 300,
    }).start();

  const onPressOut = () =>
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      damping: 15,
      stiffness: 300,
    }).start();

  return (
    <Pressable
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      accessibilityRole="button"
      accessibilityLabel={`${title} ${formattedPrice} ${currency}`}
    >
      <Animated.View style={[styles.card, { transform: [{ scale: scaleAnim }] }]}>

        {/* ── Full-bleed image ── */}
        <View style={styles.imageWrap}>
          <Image
            source={{ uri: imageUri }}
            style={styles.image}
            resizeMode="cover"
          />

          {/* Soft dark vignette at bottom so text is readable */}
          <View style={styles.vignette} />

          {/* Heart button — top right */}
          <Pressable
            onPress={onPressFavorite}
            style={styles.heartBtn}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons
              name={isFavorite ? "heart" : "heart-outline"}
              size={scale(16)}
              color={isFavorite ? "#f9b418" : "rgba(255,255,255,0.85)"}
            />
          </Pressable>

          {/* Stock badge — top left, only if provided */}
          {stockLabel ? (
            <View style={styles.stockBadge}>
              <View style={styles.stockDot} />
              <Text style={styles.stockText}>{stockLabel}</Text>
            </View>
          ) : null}
        </View>

        {/* ── Info bar ── */}
        <View style={styles.infoBar}>
          <View style={styles.textCol}>
            <Text numberOfLines={1} style={styles.title}>
              {title}
            </Text>
            <View style={styles.priceRow}>
              <Text style={styles.price}>{formattedPrice}</Text>
              <Text style={styles.currency}> {currency}</Text>
            </View>
          </View>

          {/* Arrow button */}
          <Pressable style={styles.arrowBtn} onPress={onPress}>
            <Ionicons
              name="arrow-forward"
              size={scale(16)}
              color="#1a0a00"
            />
          </Pressable>
        </View>

      </Animated.View>
    </Pressable>
  );
}

const CARD_W = vw(52);

const styles = StyleSheet.create({
  card: {
    width: CARD_W,
    borderRadius: moderateScale(24),
    backgroundColor: "#fff",
    margin: scale(8),
    overflow: "hidden",
    // Soft elevation
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 20,
    elevation: 10,
  },

  // ── Image ─────────────────────────────────────────────
  imageWrap: {
    width: "100%",
    height: verticalScale(210),
    backgroundColor: "#f0ece6",
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  // Bottom vignette — fades image into the white info bar
  vignette: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "35%",
    backgroundColor: "rgba(0,0,0,0.18)",
  },

  // Heart
  heartBtn: {
    position: "absolute",
    top: verticalScale(12),
    right: scale(12),
    width: moderateScale(34),
    height: moderateScale(34),
    borderRadius: moderateScale(17),
    backgroundColor: "rgba(20,12,4,0.45)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },

  // Stock badge
  stockBadge: {
    position: "absolute",
    top: verticalScale(12),
    left: scale(12),
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(20,12,4,0.5)",
    borderWidth: 1,
    borderColor: "rgba(92,184,92,0.55)",
    paddingHorizontal: scale(8),
    paddingVertical: verticalScale(3),
    borderRadius: moderateScale(20),
    gap: scale(4),
  },
  stockDot: {
    width: scale(5),
    height: scale(5),
    borderRadius: scale(3),
    backgroundColor: "#5cb85c",
  },
  stockText: {
    color: "#5cb85c",
    fontSize: responsiveFontSize(10),
    fontWeight: "600",
    letterSpacing: 0.3,
  },

  // ── Info bar ───────────────────────────────────────────
  infoBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: scale(14),
    paddingVertical: verticalScale(14),
    backgroundColor: "#fff",
  },
  textCol: {
    flex: 1,
    marginRight: scale(10),
  },
  title: {
    fontSize: responsiveFontSize(14),
    fontWeight: "700",
    color: "#1a0f04",
    letterSpacing: 0.1,
    marginBottom: verticalScale(3),
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  price: {
    fontSize: responsiveFontSize(20),
    fontWeight: "800",
    color: "#f9b418",
    letterSpacing: -0.5,
  },
  currency: {
    fontSize: responsiveFontSize(11),
    fontWeight: "600",
    color: "rgba(249,180,24,0.65)",
    letterSpacing: 0.4,
  },

  // Arrow button
  arrowBtn: {
    width: moderateScale(38),
    height: moderateScale(38),
    borderRadius: moderateScale(19),
    backgroundColor: "#f9b418",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#f9b418",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
});