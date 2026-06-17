import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef, useState } from "react";
import { Animated, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";
import { GOLD, DARK_RED, RED, BLACK } from "@/shared/constants/Colors";
import { PROMO_CARD_GAP, PROMO_CARD_WIDTH } from "@/shared/constants/Dimensions";
import { usePromos } from "@/features/promo/hooks/usePromos";
import type { Promo } from "@/features/promo/types/promo";
import { scale } from "@/shared/utils/responsive";
import { promoStripStyles as styles } from "./PromoStrip.styles";

const ITEM_SIZE = PROMO_CARD_WIDTH + PROMO_CARD_GAP;
// Cards keep the brand solid-gold gradient; only the accent is data-driven.
const GOLD_GRADIENT: [string, string, string] = [GOLD, GOLD, GOLD];

export default function PromoStrip() {
  const router = useRouter();
  const { data: promos = [], isLoading } = usePromos();
  const scrollRef = useRef<ScrollView>(null);
  const currentIndex = useRef(0);
  const isUserInteracting = useRef(false);
  const scrollX = useRef(new Animated.Value(0)).current;
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePress = (promo: Promo) => {
    if (promo.destinationType === "screen") {
      router.push(promo.destinationValue as never);
      return;
    }

    if (promo.destinationType === "collection") {
      router.push({
        pathname: "/collection/[name]",
        params: { name: promo.destinationValue },
      });
      return;
    }

    if (promo.destinationType === "product") {
      router.push({
        pathname: "/product/[id]",
        params: { id: promo.destinationValue },
      });
      return;
    }

    router.push({
      pathname: "/category/[label]",
      params: { label: promo.destinationValue },
    });
  };

  const updateIndex = (offsetX: number) => {
    const nextIndex = Math.max(
      0,
      Math.min(promos.length - 1, Math.round(offsetX / ITEM_SIZE)),
    );

    currentIndex.current = nextIndex;
    setActiveIndex(nextIndex);
  };

  useEffect(() => {
    if (promos.length <= 1) return;
    const interval = setInterval(() => {
      if (isUserInteracting.current) {
        return;
      }

      currentIndex.current = (currentIndex.current + 1) % promos.length;
      setActiveIndex(currentIndex.current);
      scrollRef.current?.scrollTo({
        x: currentIndex.current * ITEM_SIZE,
        animated: true,
      });
    }, 3400);
    return () => clearInterval(interval);
  }, [promos.length]);

  // No promos configured → hide the whole section (matches Best Sellers).
  if (!isLoading && promos.length === 0) return null;

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>Our Best Promos</Text>
          <Text style={styles.sectionSubtitle}>
            Don't miss out on our exclusive offers
          </Text>
        </View>
      </View>

      {isLoading && promos.length === 0 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scroll}
        >
          {Array.from({ length: 2 }).map((_, i) => (
            <View key={`promo-sk-${i}`} style={styles.cardSkeleton} />
          ))}
        </ScrollView>
      ) : (
        <PromoCarousel
          promos={promos}
          scrollRef={scrollRef}
          scrollX={scrollX}
          activeIndex={activeIndex}
          isUserInteracting={isUserInteracting}
          updateIndex={updateIndex}
          handlePress={handlePress}
        />
      )}
    </View>
  );
}

type CarouselProps = {
  promos: Promo[];
  scrollRef: React.RefObject<ScrollView | null>;
  scrollX: Animated.Value;
  activeIndex: number;
  isUserInteracting: React.MutableRefObject<boolean>;
  updateIndex: (offsetX: number) => void;
  handlePress: (promo: Promo) => void;
};

function PromoCarousel({
  promos,
  scrollRef,
  scrollX,
  activeIndex,
  isUserInteracting,
  updateIndex,
  handlePress,
}: CarouselProps) {
  return (
    <View style={styles.wrap}>
      <Animated.ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={ITEM_SIZE}
        snapToAlignment="start"
        disableIntervalMomentum
        scrollEventThrottle={16}
        contentContainerStyle={styles.scroll}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: true },
        )}
        onScrollBeginDrag={() => {
          isUserInteracting.current = true;
        }}
        onMomentumScrollEnd={(e) => {
          isUserInteracting.current = false;
          updateIndex(e.nativeEvent.contentOffset.x);
        }}
      >
        {promos.map((promo, index) => {
          const accent = promo.accent ?? RED;
          const inputRange = [
            (index - 1) * ITEM_SIZE,
            index * ITEM_SIZE,
            (index + 1) * ITEM_SIZE,
          ];

          const cardScale = scrollX.interpolate({
            inputRange,
            outputRange: [0.985, 1, 0.985],
            extrapolate: "clamp",
          });

          const cardTranslateY = scrollX.interpolate({
            inputRange,
            outputRange: [5, 0, 5],
            extrapolate: "clamp",
          });

          const cardOpacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.9, 1, 0.9],
            extrapolate: "clamp",
          });

          return (
            <Animated.View
              key={promo._id}
              style={[
                styles.cardShell,
                {
                  opacity: cardOpacity,
                  shadowColor: accent,
                  transform: [
                    { scale: cardScale },
                    { translateY: cardTranslateY },
                  ],
                },
              ]}
            >
              <TouchableOpacity
                activeOpacity={0.94}
                accessibilityRole="button"
                accessibilityLabel={`${promo.title}. ${promo.description}`}
                accessibilityHint={`Opens the ${promo.title} promo section.`}
                onPress={() => handlePress(promo)}
                style={styles.cardTouchArea}
              >
                <LinearGradient
                  colors={GOLD_GRADIENT}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={[
                    styles.card,
                    { borderColor: accent },
                  ]}
                >
                  <View
                    pointerEvents="none"
                    style={[
                      styles.accentStrip,
                      { backgroundColor: accent },
                    ]}
                  />

                  <View style={styles.topRow}>
                    <View
                      style={[
                        styles.badge,
                        {
                          backgroundColor: accent,
                          borderColor: accent === GOLD ? RED : GOLD,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.badgeText,
                          { color: accent === GOLD ? DARK_RED : GOLD },
                        ]}
                      >
                        {promo.eyebrow}
                      </Text>
                    </View>

                    <Text style={styles.cardIndex}>
                      {String(index + 1).padStart(2, "0")}
                    </Text>
                  </View>

                  <View style={styles.heroRow}>
                    <View
                      style={[
                        styles.iconBubble,
                        {
                          backgroundColor: DARK_RED,
                          borderColor: accent,
                        },
                      ]}
                    >
                      <Ionicons
                        name={promo.icon as any}
                        size={scale(24)}
                        color={GOLD}
                      />
                    </View>

                    <View style={styles.copyBlock}>
                      <Text numberOfLines={2} style={styles.title}>
                        {promo.title}
                      </Text>
                      <Text numberOfLines={2} style={styles.description}>
                        {promo.description}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.footerRow}>
                    <View
                      style={[
                        styles.ctaPill,
                        { backgroundColor: BLACK },
                      ]}
                    >
                      <Text style={styles.ctaText}>{promo.cta}</Text>
                      <Ionicons name="chevron-forward" size={scale(12)} color={GOLD} />
                    </View>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            </Animated.View>
          );
        })}
      </Animated.ScrollView>

      <View style={styles.indicatorRow}>
        <View style={styles.dotsRow}>
          {promos.map((promo, index) => {
            const isActive = index === activeIndex;
            return (
              <View
                key={promo._id}
                style={[
                  styles.dot,
                  {
                    backgroundColor: isActive ? RED : DARK_RED,
                    borderColor: isActive ? RED : GOLD,
                  },
                  isActive ? styles.dotActive : styles.dotInactive,
                ]}
              />
            );
          })}
        </View>
      </View>
    </View>
  );
}
