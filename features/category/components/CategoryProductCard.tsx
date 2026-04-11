import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRef } from "react";
import { Animated, Image, Pressable, Text, View } from "react-native";
import { scale } from "@/shared/utils/responsive";
import { categoryProductCardStyles as s } from "@/features/category/components/CategoryProductCard.styles";

export type CategoryProductCardProps = {
  title: string;
  subtitle?: string;
  price: number | string;
  currency?: string;
  imageUri: string;
  badge?: "new" | "sale" | "hot";
  stockLabel?: string;
  isFavorite?: boolean;
  onPressFavorite?: () => void;
  onPress?: () => void;
};

const badgeLabels: Record<string, { label: string; icon: string }> = {
  new:  { label: "NEW",  icon: "flash" },
  sale: { label: "SALE", icon: "pricetag" },
  hot:  { label: "HOT",  icon: "flame" },
};

export default function CategoryProductCard({
  title,
  subtitle,
  price,
  currency = "TND",
  imageUri,
  badge,
  stockLabel,
  isFavorite = false,
  onPressFavorite,
  onPress,
}: CategoryProductCardProps) {
  const formattedPrice =
    typeof price === "number" ? price.toFixed(2) : String(price);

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

  const bc = badge ? badgeLabels[badge] : null;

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
            source={{ uri: imageUri }}
            style={s.image}
            resizeMode="cover"
          />
          <LinearGradient
            colors={["transparent", "rgba(13,13,13,0.6)", "#0d0d0d"]}
            locations={[0, 0.5, 1]}
            style={s.gradient}
          />

          <View style={s.topRow}>
            {bc ? (
              <View style={s.badge}>
                <Ionicons name={bc.icon as any} size={scale(8)} color="#0d0d0d" />
                <Text style={s.badgeText}>{bc.label}</Text>
              </View>
            ) : (
              <View />
            )}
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

          {stockLabel ? (
            <View style={s.stockBadge}>
              <View style={s.stockDot} />
              <Text style={s.stockText}>{stockLabel}</Text>
            </View>
          ) : null}
        </View>

        <View style={s.infoBar}>
          <Text numberOfLines={1} style={s.title}>{title}</Text>
          {subtitle ? (
            <Text numberOfLines={1} style={s.subtitle}>{subtitle}</Text>
          ) : null}

          <View style={s.bottomRow}>
            <View style={s.priceRow}>
              <Text style={s.price}>{formattedPrice}</Text>
              <Text style={s.currency}>{currency}</Text>
            </View>
            <Pressable
              style={s.cartBtn}
              onPress={onPress}
              hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
            >
              <Ionicons name="bag-add" size={scale(13)} color="#0d0d0d" />
            </Pressable>
          </View>
        </View>
      </Animated.View>
    </Pressable>
  );
}
