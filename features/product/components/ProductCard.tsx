import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRef } from "react";
import { Animated, Image, Pressable, Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import { scale } from "@/shared/utils/responsive";
import { resolveColorHex } from "@/shared/constants/Colors";
import { stockLabelText } from "@/features/product/lib/stock";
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
  stockLabel?: string;
  isFavorite?: boolean;
  onPressFavorite?: () => void;
  onPress?: () => void;
};

const MAX_COLOR_DOTS = 4;

const badgeConfig: Record<BadgeType, { style: object; labelKey: string; icon: string }> = {
  new:  { style: s.badgeNew,  labelKey: "product.badgeNew",  icon: "flash" },
  sale: { style: s.badgeSale, labelKey: "product.badgeSale", icon: "pricetag" },
  hot:  { style: s.badgeHot,  labelKey: "product.badgeHot",  icon: "flame" },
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
  stockLabel,
  isFavorite = false,
  onPressFavorite,
  onPress,
}: ProductCardProps) {
  const { t } = useTranslation();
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
                  size={scale(9)}
                  color="#0d0d0d"
                />
                <Text style={s.badgeText}>
                  {t(bc.labelKey)}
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

          {/* Stock label — bottom left */}
          {stockLabel ? (() => {
            const tone =
              stockLabel === "Sold Out"
                ? { dot: "#e74c3c", text: "#e74c3c", border: "rgba(231,76,60,0.35)" }
                : stockLabel === "Limited"
                ? { dot: "#f9b418", text: "#f9b418", border: "rgba(249,180,24,0.35)" }
                : { dot: "#5cb85c", text: "#f9b418", border: "rgba(249,180,24,0.25)" };
            return (
              <View style={[s.stockBadge, { borderColor: tone.border }]}>
                <View style={[s.stockDot, { backgroundColor: tone.dot }]} />
                <Text style={[s.stockText, { color: tone.text }]}>
                  {stockLabelText(stockLabel, t)}
                </Text>
              </View>
            );
          })() : null}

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

          {/* Color swatches — always reserves the row height so cards stay uniform */}
          <View style={s.colorsRow}>
            {visibleColors.length > 0
              ? visibleColors.map((c, i) => (
                  <View
                    key={`${c}-${i}`}
                    style={[s.colorDot, { backgroundColor: resolveColorHex(c) }]}
                  />
                ))
              : null}
            {extraColors > 0 ? (
              <Text style={s.colorMore}>+{extraColors}</Text>
            ) : null}
          </View>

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
