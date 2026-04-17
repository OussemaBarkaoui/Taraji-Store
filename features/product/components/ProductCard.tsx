import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRef } from "react";
import { Animated, Image, Pressable, Text, View } from "react-native";
import { scale } from "@/shared/utils/responsive";
import { productCardStyles as s } from "./ProductCard.styles";

/* ── Badge variants ── */
export type BadgeType = "new" | "sale" | "hot";

export type ProductCardProps = {
  title: string;
  price: number | string;
  oldPrice?: number | string;
  currency?: string;
  imageUri: string;
  badge?: BadgeType;
  rating?: number;
  colors?: string[];
  isFavorite?: boolean;
  onPressFavorite?: () => void;
  onPress?: () => void;
};

/**
 * Brand overrides — falls through to the raw color name (lowercased)
 * for anything else, which covers CSS named colors like "red", "black".
 */
const COLOR_MAP: Record<string, string> = {
  red: "#C8102E",
  yellow: "#f9b418",
  gold: "#f9b418",
  black: "#111",
  white: "#fafafa",
};

const resolveColor = (name: string) => {
  const key = name.trim().toLowerCase();
  return COLOR_MAP[key] ?? key;
};

const MAX_COLOR_DOTS = 4;

const badgeConfig: Record<BadgeType, { style: object; label: string; icon: string }> = {
  new:  { style: s.badgeNew,  label: "Promo",  icon: "flash" },
  sale: { style: s.badgeSale, label: "SALE", icon: "pricetag" },
  hot:  { style: s.badgeHot,  label: "HOT",  icon: "flame" },
};

const formatPrice = (value: number | string) =>
  typeof value === "number" ? value.toFixed(2) : String(value);

export default function ProductCard({
  title,
  price,
  oldPrice,
  currency = "TND",
  imageUri,
  badge,
  rating,
  colors,
  isFavorite = false,
  onPressFavorite,
  onPress,
}: ProductCardProps) {
  const visibleColors = colors?.slice(0, MAX_COLOR_DOTS) ?? [];
  const extraColors =
    colors && colors.length > MAX_COLOR_DOTS
      ? colors.length - MAX_COLOR_DOTS
      : 0;
  const formattedPrice = formatPrice(price);
  const hasDiscount =
    oldPrice !== undefined && Number(oldPrice) > Number(price);
  const formattedOldPrice = hasDiscount ? formatPrice(oldPrice!) : null;

  /* ── press animation ── */
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const onPressIn = () =>
    Animated.spring(scaleAnim, {
      toValue: 0.955,
      useNativeDriver: true,
      damping: 14,
      stiffness: 280,
    }).start();

  const onPressOut = () =>
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      damping: 14,
      stiffness: 280,
    }).start();

  const bc = badge ? badgeConfig[badge] : null;

  return (
    <Pressable
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      accessibilityRole="button"
      accessibilityLabel={`${title} ${formattedPrice} ${currency}`}
    >
      <Animated.View style={[s.card, { transform: [{ scale: scaleAnim }] }]}>

        {/* ─── Image ─── */}
        <View style={s.imageWrap}>
          <Image
            source={{ uri: imageUri }}
            style={s.image}
            resizeMode="cover"
          />

          {/* Softer gradient so product stays visible */}
          <LinearGradient
            colors={["transparent", "rgba(13,13,13,0.35)", "#0d0d0d"]}
            locations={[0, 0.7, 1]}
            style={s.gradient}
          />

          {/* Top row: badge + heart */}
          <View style={s.topRow}>
            {bc ? (
              <View style={[s.badge, bc.style]}>
                <Ionicons
                  name={bc.icon as any}
                  size={scale(10)}
                  color="#0d0d0d"
                />
                <Text style={s.badgeText}>
                  {bc.label}
                </Text>
              </View>
            ) : (
              <View />
            )}

            <Pressable
              onPress={onPressFavorite}
              style={s.heartBtn}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons
                name={isFavorite ? "heart" : "heart-outline"}
                size={scale(16)}
                color={isFavorite ? "#f9b418" : "rgba(249,180,24,0.45)"}
              />
            </Pressable>
          </View>

          {/* Rating — bottom right */}
          {rating != null ? (
            <View style={s.ratingBadge}>
              <Ionicons name="star" size={scale(10)} color="#f9b418" />
              <Text style={s.ratingText}>{rating.toFixed(1)}</Text>
            </View>
          ) : null}
        </View>

        {/* ─── Info ─── */}
        <View style={s.infoBar}>
          <Text numberOfLines={1} style={s.title}>
            {title}
          </Text>

          {/* Color swatches */}
          {visibleColors.length > 0 ? (
            <View style={s.colorsRow}>
              {visibleColors.map((c, i) => (
                <View
                  key={`${c}-${i}`}
                  style={[s.colorDot, { backgroundColor: resolveColor(c) }]}
                />
              ))}
              {extraColors > 0 ? (
                <Text style={s.colorMore}>+{extraColors}</Text>
              ) : null}
            </View>
          ) : null}

          {/* Price + optional discount, inline */}
          <View style={s.priceRow}>
            <Text style={s.price}>{formattedPrice}</Text>
            <Text style={s.currency}>{currency}</Text>
            {formattedOldPrice ? (
              <>
                <Text style={s.oldPrice}>{formattedOldPrice}</Text>
                <Text style={s.oldCurrency}>{currency}</Text>
              </>
            ) : null}
          </View>
        </View>

      </Animated.View>
    </Pressable>
  );
}
