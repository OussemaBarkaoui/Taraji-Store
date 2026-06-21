import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRef } from "react";
import { Animated, Pressable, Text, View } from "react-native";
import { Image } from "expo-image";
import { scale } from "@/shared/utils/responsive";
import { resolveColorHex } from "@/shared/constants/Colors";
import { categoryProductCardStyles as s } from "@/features/category/components/CategoryProductCard.styles";

export type CategoryProductCardProps = {
  title: string;
  price: number | string;
  oldPrice?: number | string;
  currency?: string;
  imageUri: string;
  colors?: string[];
  isFavorite?: boolean;
  onPressFavorite?: () => void;
  onPress?: () => void;
};

const MAX_COLOR_DOTS = 4;

const formatPrice = (value: number | string) =>
  typeof value === "number" ? value.toFixed(2) : String(value);

export default function CategoryProductCard({
  title,
  price,
  oldPrice,
  currency = "TND",
  imageUri,
  colors,
  isFavorite = false,
  onPressFavorite,
  onPress,
}: CategoryProductCardProps) {
  const visibleColors = colors?.slice(0, MAX_COLOR_DOTS) ?? [];
  const extraColors =
    colors && colors.length > MAX_COLOR_DOTS
      ? colors.length - MAX_COLOR_DOTS
      : 0;
  const formattedPrice = formatPrice(price);
  const hasDiscount =
    oldPrice !== undefined && Number(oldPrice) > Number(price);
  const formattedOldPrice = hasDiscount ? formatPrice(oldPrice!) : null;

  const scaleAnim = useRef(new Animated.Value(1)).current;

  const onPressIn = () =>
    Animated.spring(scaleAnim, {
      toValue: 0.96,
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

  return (
    <Pressable
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      accessibilityRole="button"
      accessibilityLabel={`${title} ${formattedPrice} ${currency}`}
    >
      <Animated.View style={[s.card, { transform: [{ scale: scaleAnim }] }]}>
        <View style={s.imageWrap}>
          <Image
            source={imageUri}
            style={s.image}
            contentFit="cover"
            transition={150}
            cachePolicy="memory-disk"
          />
          <LinearGradient
            colors={["transparent", "rgba(13,13,13,0.35)", "#0d0d0d"]}
            locations={[0, 0.7, 1]}
            style={s.gradient}
          />

          <View style={s.topRow}>
            <View />
            <Pressable
              onPress={onPressFavorite}
              style={s.heartBtn}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Ionicons
                name={isFavorite ? "heart" : "heart-outline"}
                size={scale(13)}
                color={isFavorite ? "#f9b418" : "rgba(249,180,24,0.45)"}
              />
            </Pressable>
          </View>
        </View>

        <View style={s.infoBar}>
          <Text numberOfLines={1} style={s.title}>
            {title}
          </Text>

          {/* Color swatches — always reserves the row height so cards stay uniform */}
          <View style={s.colorsRow}>
            {visibleColors.length > 1
              ? visibleColors.map((c, i) => (
                  <View
                    key={`${c}-${i}`}
                    style={[s.colorDot, { backgroundColor: resolveColorHex(c) }]}
                  />
                ))
              : null}
            {visibleColors.length > 1 && extraColors > 0 ? (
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
