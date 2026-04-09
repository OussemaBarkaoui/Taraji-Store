import { useEffect, useRef } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { PROMO_CARD_GAP, PROMO_CARD_WIDTH } from "@/shared/constants/Dimensions";
import { PROMOS } from "@/shared/constants/HomeScreenData";
import { promoStripStyles as styles } from "./PromoStrip.styles";

export default function PromoStrip() {
  const scrollRef = useRef<ScrollView>(null);
  const currentIndex = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      currentIndex.current = (currentIndex.current + 1) % PROMOS.length;
      scrollRef.current?.scrollTo({
        x: currentIndex.current * (PROMO_CARD_WIDTH + PROMO_CARD_GAP),
        animated: true,
      });
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <ScrollView
      ref={scrollRef}
      horizontal
      showsHorizontalScrollIndicator={false}
      decelerationRate="fast"
      snapToInterval={PROMO_CARD_WIDTH + PROMO_CARD_GAP}
      snapToAlignment="start"
      contentContainerStyle={styles.scroll}
      onMomentumScrollEnd={(e) => {
        currentIndex.current = Math.round(
          e.nativeEvent.contentOffset.x / (PROMO_CARD_WIDTH + PROMO_CARD_GAP),
        );
      }}
    >
      {PROMOS.map((promo) => (
        <TouchableOpacity
          key={promo.id}
          activeOpacity={0.88}
          style={styles.card}
        >
          <View style={styles.iconWrap}>
            <Text style={styles.emoji}>{promo.icon}</Text>
          </View>
          <Text style={styles.label}>{promo.label}</Text>
          <View style={styles.btn}>
            <Text style={styles.btnText}>DÉCOUVRIR</Text>
            <Text style={styles.btnArrow}>→</Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
