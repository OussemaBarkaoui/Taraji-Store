import { Ionicons } from "@expo/vector-icons";
import { useRef } from "react";
import { Animated, Image, Pressable, Text, View } from "react-native";
import { scale } from "@/shared/utils/responsive";
import { productCardStyles as styles } from "./ProductCard.styles";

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

