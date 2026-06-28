import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Animated, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useRouter, type Href } from "expo-router";
import { GOLD, DARK_RED, RED, BLACK } from "@/shared/constants/Colors";
import { PROMO_CARD_GAP, PROMO_CARD_WIDTH } from "@/shared/constants/Dimensions";
import { scale } from "@/shared/utils/responsive";
import { promoStripStyles as styles } from "./PromoStrip.styles";

const ITEM_SIZE = PROMO_CARD_WIDTH + PROMO_CARD_GAP;
// Cards keep the brand solid-gold gradient; only the accent is data-driven.
const GOLD_GRADIENT: [string, string, string] = [GOLD, GOLD, GOLD];

// Static, hand-curated promo cards. Text is rendered through i18n (FR/EN) at
// render time — intentionally NOT sourced from the DB so the copy can be
// translated. Edit this list to add / reorder cards.
type StaticPromo = {
  id: "limited" | "gifts" | "discount";
  icon: keyof typeof Ionicons.glyphMap;
  accent: string;
  route: Href;
};

const PROMOS: StaticPromo[] = [
  {
    id: "limited",
    icon: "diamond-outline",
    accent: RED,
    route: "/limited-edition",
  },
  { id: "gifts", icon: "gift-outline", accent: GOLD, route: "/accessories" },
  { id: "discount", icon: "pricetag-outline", accent: RED, route: "/discounts" },
];

// A promo with its copy already resolved through the translator.
type PromoCard = StaticPromo & {
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
};

export default function PromoStrip() {
  const router = useRouter();
  const { t } = useTranslation();

  const promos: PromoCard[] = PROMOS.map((p) => ({
    ...p,
    eyebrow: t(`promoCards.${p.id}Eyebrow`),
    title: t(`promoCards.${p.id}Title`),
    description: t(`promoCards.${p.id}Desc`),
    cta: t(`promoCards.${p.id}Cta`),
  }));

  const scrollRef = useRef<ScrollView>(null);
  const currentIndex = useRef(0);
  const isUserInteracting = useRef(false);
  const scrollX = useRef(new Animated.Value(0)).current;
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePress = (promo: PromoCard) => {
    router.push(promo.route);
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

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>{t("home.promos")}</Text>
          <Text style={styles.sectionSubtitle}>{t("home.promosSub")}</Text>
        </View>
      </View>

      <PromoCarousel
        promos={promos}
        scrollRef={scrollRef}
        scrollX={scrollX}
        activeIndex={activeIndex}
        isUserInteracting={isUserInteracting}
        updateIndex={updateIndex}
        handlePress={handlePress}
      />
    </View>
  );
}

type CarouselProps = {
  promos: PromoCard[];
  scrollRef: React.RefObject<ScrollView | null>;
  scrollX: Animated.Value;
  activeIndex: number;
  isUserInteracting: React.MutableRefObject<boolean>;
  updateIndex: (offsetX: number) => void;
  handlePress: (promo: PromoCard) => void;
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
              key={promo.id}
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
