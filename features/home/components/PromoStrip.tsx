import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef, useState } from "react";
import { Animated, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";
import { GOLD, DARK_RED, RED, BLACK } from "@/shared/constants/Colors";
import { PROMO_CARD_GAP, PROMO_CARD_WIDTH } from "@/shared/constants/Dimensions";
import { PROMOS, type PromoCard } from "@/shared/constants/HomeScreenData";
import { scale } from "@/shared/utils/responsive";
import { promoStripStyles as styles } from "./PromoStrip.styles";

const ITEM_SIZE = PROMO_CARD_WIDTH + PROMO_CARD_GAP;

export default function PromoStrip() {
  const router = useRouter();
  const scrollRef = useRef<ScrollView>(null);
  const currentIndex = useRef(0);
  const isUserInteracting = useRef(false);
  const scrollX = useRef(new Animated.Value(0)).current;
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePress = (promo: PromoCard) => {
    if (promo.destination.type === "screen") {
      router.push(promo.destination.pathname);
      return;
    }

    if (promo.destination.type === "collection") {
      router.push({
        pathname: "/collection/[name]",
        params: { name: promo.destination.value },
      });
      return;
    }

    router.push({
      pathname: "/category/[label]",
      params: { label: promo.destination.value },
    });
  };

  const updateIndex = (offsetX: number) => {
    const nextIndex = Math.max(
      0,
      Math.min(PROMOS.length - 1, Math.round(offsetX / ITEM_SIZE)),
    );

    currentIndex.current = nextIndex;
    setActiveIndex(nextIndex);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (isUserInteracting.current || PROMOS.length <= 1) {
        return;
      }

      currentIndex.current = (currentIndex.current + 1) % PROMOS.length;
      setActiveIndex(currentIndex.current);
      scrollRef.current?.scrollTo({
        x: currentIndex.current * ITEM_SIZE,
        animated: true,
      });
    }, 3400);
    return () => clearInterval(interval);
  }, []);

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
        {PROMOS.map((promo, index) => {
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
              key={promo.id}
              style={[
                styles.cardShell,
                {
                  opacity: cardOpacity,
                  shadowColor: promo.accent,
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
                  colors={promo.gradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={[
                    styles.card,
                    { borderColor: promo.accent },
                  ]}
                >
                  <View
                    pointerEvents="none"
                    style={[
                      styles.accentStrip,
                      { backgroundColor: promo.accent },
                    ]}
                  />

                  <View style={styles.topRow}>
                    <View
                      style={[
                        styles.badge,
                        {
                          backgroundColor: promo.accent,
                          borderColor: promo.accent === GOLD ? RED : GOLD,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.badgeText,
                          { color: promo.accent === GOLD ? DARK_RED : GOLD },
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
                          borderColor: promo.accent,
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
          {PROMOS.map((promo, index) => {
            const isActive = index === activeIndex;
            return (
              <View
                key={promo.id}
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
