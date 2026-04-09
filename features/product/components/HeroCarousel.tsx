import { RefObject } from "react";
import { Animated, Image, NativeScrollEvent, NativeSyntheticEvent, ScrollView, Text, View } from "react-native";
import { SCREEN_WIDTH } from "@/features/product/screens/ProductDetailScreen.styles";
import { heroCarouselStyles as styles } from "./HeroCarousel.styles";

type HeroCarouselProps = {
  images: string[];
  activeIndex: number;
  heroScrollRef: RefObject<ScrollView | null>;
  onMomentumScrollEnd: (e: NativeSyntheticEvent<NativeScrollEvent>) => void;
};

export function HeroCarousel({
  images,
  activeIndex,
  heroScrollRef,
  onMomentumScrollEnd,
}: HeroCarouselProps) {
  return (
    <View style={styles.heroWrapper}>
      <ScrollView
        ref={heroScrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onMomentumScrollEnd}
        scrollEventThrottle={16}
        decelerationRate="fast"
        style={styles.heroScroll}
      >
        {images.map((img, i) => (
          <View key={i} style={styles.heroSlide}>
            <View style={styles.heroImageContainer}>
              <Image
                source={{ uri: img }}
                style={styles.heroImage}
                resizeMode="contain"
              />
            </View>
          </View>
        ))}
      </ScrollView>

      {images.length > 1 && (
        <View style={styles.counterBadge}>
          <Text style={styles.counterText}>
            {activeIndex + 1} / {images.length}
          </Text>
        </View>
      )}

      {images.length > 1 && (
        <View style={styles.dotsRow}>
          {images.map((_, i) => (
            <Animated.View
              key={i}
              style={[
                styles.dot,
                i === activeIndex ? styles.dotActive : styles.dotInactive,
              ]}
            />
          ))}
        </View>
      )}
    </View>
  );
}
