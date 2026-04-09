import { RefObject } from "react";
import { Animated, Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { imageFilmstripStyles as styles } from "./ImageFilmstrip.styles";

type ImageFilmstripProps = {
  images: string[];
  activeIndex: number;
  thumbScrollRef: RefObject<ScrollView | null>;
  thumbScales: Animated.Value[];
  onSelectImage: (index: number) => void;
};

export function ImageFilmstrip({
  images,
  activeIndex,
  thumbScrollRef,
  thumbScales,
  onSelectImage,
}: ImageFilmstripProps) {
  if (images.length <= 1) return null;

  return (
    <ScrollView
      ref={thumbScrollRef}
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.filmstrip}
      contentContainerStyle={styles.filmstripContent}
    >
      {images.map((img, i) => {
        const isActive = i === activeIndex;
        return (
          <TouchableOpacity
            key={i}
            onPress={() => onSelectImage(i)}
            activeOpacity={0.85}
          >
            <Animated.View
              style={[
                styles.thumbFrame,
                isActive ? styles.thumbFrameActive : styles.thumbFrameInactive,
                { transform: [{ scale: thumbScales[i] }] },
              ]}
            >
              <Image
                source={{ uri: img }}
                style={styles.thumbImage}
                resizeMode="cover"
              />
              {isActive && (
                <View style={styles.thumbActiveTick}>
                  <Text style={styles.thumbTickIcon}>✓</Text>
                </View>
              )}
              {!isActive && <View style={styles.thumbDimOverlay} />}
            </Animated.View>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}
