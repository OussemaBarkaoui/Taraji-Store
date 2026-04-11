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
  subtitle?: string;
  price: number | string;
  oldPrice?: number | string;
  currency?: string;
  imageUri: string;
  badge?: BadgeType;
  stockLabel?: string;
  rating?: number;
  sizes?: string[];
  isFavorite?: boolean;
  onPressFavorite?: () => void;
  onPressAddToCart?: () => void;
  onPress?: () => void;
};

const badgeConfig: Record<BadgeType, { style: object; label: string; icon: string }> = {
  new:  { style: s.badgeNew,  label: "NEW",  icon: "flash" },
  sale: { style: s.badgeSale, label: "SALE", icon: "pricetag" },
  hot:  { style: s.badgeHot,  label: "HOT",  icon: "flame" },
};

export default function ProductCard({
  title,
  subtitle,
  price,
  oldPrice,
  currency = "TND",
  imageUri,
  badge,
  stockLabel,
  rating,
  sizes,
  isFavorite = false,
  onPressFavorite,
  onPressAddToCart,
  onPress,
}: ProductCardProps) {
  const formattedPrice =
    typeof price === "number" ? price.toFixed(2) : String(price);
  const formattedOldPrice = oldPrice
    ? typeof oldPrice === "number"
      ? oldPrice.toFixed(2)
      : String(oldPrice)
    : null;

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

          {/* Cinematic gradient overlay */}
          <LinearGradient
            colors={["transparent", "rgba(13,13,13,0.85)", "#0d0d0d"]}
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

          {/* Stock label — bottom left */}
          {stockLabel ? (
            <View style={s.stockBadge}>
              <View style={s.stockDot} />
              <Text style={s.stockText}>{stockLabel}</Text>
            </View>
          ) : null}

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
          {subtitle ? (
            <Text numberOfLines={1} style={s.subtitle}>
              {subtitle}
            </Text>
          ) : null}

          {/* Size pills */}
          {sizes && sizes.length > 0 ? (
            <View style={s.sizesRow}>
              {sizes.map((sz) => (
                <View key={sz} style={s.sizePill}>
                  <Text style={s.sizePillText}>{sz}</Text>
                </View>
              ))}
            </View>
          ) : null}

          {/* Price + cart button */}
          <View style={s.bottomRow}>
            <View style={s.priceCol}>
              <View style={s.priceRow}>
                <Text style={s.price}>{formattedPrice}</Text>
                <Text style={s.currency}>{currency}</Text>
              </View>
              {formattedOldPrice ? (
                <Text style={s.oldPrice}>{formattedOldPrice} {currency}</Text>
              ) : null}
            </View>

            <Pressable
              style={s.cartBtn}
              onPress={onPressAddToCart ?? onPress}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Ionicons name="bag-add" size={scale(16)} color="#0d0d0d" />
            </Pressable>
          </View>
        </View>

      </Animated.View>
    </Pressable>
  );
}
