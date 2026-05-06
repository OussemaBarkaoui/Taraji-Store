import {
  ActivityIndicator,
  Animated,
  NativeScrollEvent,
  NativeSyntheticEvent,
  PanResponder,
  ScrollView,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { showAlert } from "@/shared/components/ConfirmDialog";
import { useCallback, useMemo, useRef, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useProduct } from "@/features/product/hooks/useProducts";
import { scale } from "@/shared/utils/responsive";
import { useCart } from "@/features/cart/context/CartContext";
import {
  productDetailStyles as styles,
  SCREEN_WIDTH,
  SHEET_HEIGHT,
  GOLD,
} from "./ProductDetailScreen.styles";
import { resolveColorHex } from "@/shared/constants/Colors";
import { HeroCarousel } from "@/features/product/components/HeroCarousel";
import { ImageFilmstrip } from "@/features/product/components/ImageFilmstrip";
import { ColorPicker } from "@/features/product/components/ColorPicker";
import { QuantitySelector } from "@/features/product/components/QuantitySelector";
import { SizeSelector } from "@/features/product/components/SizeSelector";

const DISMISS_THRESHOLD = 80;
const OVERSCROLL_DISMISS = 55;
const MAX_GALLERY = 6;

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { data: product, isLoading } = useProduct(id);
  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");

  /* ── Color options derived from the product itself ── */
  const colorOptions = useMemo(() => {
    const names = product?.colorVariants
      ? Object.keys(product.colorVariants)
      : [];
    return names.map((label) => ({ label, hex: resolveColorHex(label) }));
  }, [product]);

  /* ── Derive images from selected color variant ── */
  const allImages = useMemo(() => {
    if (!product) return [];
    const variant = product.colorVariants?.[selectedColor];
    if (variant) {
      return [variant.heroImage, ...variant.gallery];
    }
    return [product.heroImage, ...(product.gallery ?? [])];
  }, [product, selectedColor]);

  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const translateY = useRef(new Animated.Value(0)).current;
  const heroScrollRef = useRef<ScrollView>(null);
  const thumbScrollRef = useRef<ScrollView>(null);

  // Grow the scale array as the image list grows (products may exceed MAX_GALLERY).
  const thumbScalesRef = useRef<Animated.Value[]>([]);
  while (
    thumbScalesRef.current.length < Math.max(allImages.length, MAX_GALLERY)
  ) {
    thumbScalesRef.current.push(
      new Animated.Value(thumbScalesRef.current.length === 0 ? 1 : 0.85),
    );
  }
  const thumbScales = thumbScalesRef.current;

  /* Reset carousel to first image when color changes */
  const handleSelectColor = useCallback(
    (color: string) => {
      setSelectedColor(color);
      setActiveIndex(0);
      activeIndexRef.current = 0;
      heroScrollRef.current?.scrollTo({ x: 0, animated: false });
      thumbScrollRef.current?.scrollTo({ x: 0, animated: false });
      thumbScales.forEach((s, i) => s.setValue(i === 0 ? 1 : 0.85));
    },
    [thumbScales],
  );

  const dismiss = useCallback(() => {
    if (router.canGoBack()) router.back();
    else router.replace("/(tabs)/home");
  }, [router]);

  const closeSheet = useCallback(() => {
    Animated.timing(translateY, {
      toValue: SHEET_HEIGHT,
      duration: 220,
      useNativeDriver: true,
    }).start(() => dismiss());
  }, [dismiss, translateY]);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dy) > 5,
      onPanResponderMove: (_, g) => {
        if (g.dy > 0) translateY.setValue(g.dy);
      },
      onPanResponderRelease: (_, g) => {
        if (g.dy > DISMISS_THRESHOLD || g.vy > 0.3) {
          closeSheet();
        } else {
          Animated.spring(translateY, {
            toValue: 0,
            useNativeDriver: true,
            tension: 80,
            friction: 12,
          }).start();
        }
      },
    }),
  ).current;

  const handleScroll = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (e.nativeEvent.contentOffset.y < -OVERSCROLL_DISMISS) closeSheet();
    },
    [closeSheet],
  );

  const activateIndex = useCallback(
    (page: number) => {
      const prev = activeIndexRef.current;
      if (page === prev) return;

      Animated.spring(thumbScales[prev], {
        toValue: 0.85,
        useNativeDriver: true,
        tension: 120,
        friction: 10,
      }).start();

      Animated.spring(thumbScales[page], {
        toValue: 1,
        useNativeDriver: true,
        tension: 120,
        friction: 10,
      }).start();

      activeIndexRef.current = page;
      setActiveIndex(page);

      const thumbWidth = scale(72) + scale(10);
      thumbScrollRef.current?.scrollTo({
        x: Math.max(0, page * thumbWidth - scale(16)),
        animated: true,
      });
    },
    [thumbScales],
  );

  const handleHeroScroll = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const page = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
      activateIndex(page);
    },
    [activateIndex],
  );

  const goToImage = useCallback(
    (index: number) => {
      heroScrollRef.current?.scrollTo({
        x: index * SCREEN_WIDTH,
        animated: true,
      });
      activateIndex(index);
    },
    [activateIndex],
  );

  const decrementQty = useCallback(
    () => setQuantity((q) => Math.max(1, q - 1)),
    [],
  );
  const incrementQty = useCallback(() => setQuantity((q) => q + 1), []);

  const isSoldOut = product?.stockLabel === "Sold Out";

  const handleAddToCart = useCallback(() => {
    if (!product) return;
    if (isSoldOut) return;

    const missing: string[] = [];
    if (colorOptions.length > 0 && !selectedColor) missing.push("color");
    if (!selectedSize) missing.push("size");
    if (missing.length > 0) {
      showAlert({
        title: "Selection required",
        message: `Please select a ${missing.join(" and ")} before adding to cart.`,
        tone: "warning",
      });
      return;
    }

    addToCart({
      productId: product.id,
      size: selectedSize,
      color: selectedColor,
      quantity,
    });
    dismiss();
  }, [
    addToCart,
    product,
    selectedColor,
    selectedSize,
    quantity,
    dismiss,
    colorOptions.length,
    isSoldOut,
  ]);

  const handleCustomize = useCallback(() => {
    if (isSoldOut) return;
    router.push({
      pathname: "/product/customize",
      params: { productId: id },
    });
  }, [router, id, isSoldOut]);

  return (
    <View style={styles.root}>
      <TouchableWithoutFeedback onPress={dismiss}>
        <View style={styles.backdrop} />
      </TouchableWithoutFeedback>

      <Animated.View style={[styles.sheet, { transform: [{ translateY }] }]}>
        {/* Drag handle */}
        <View style={styles.handleWrapper} {...panResponder.panHandlers}>
          <View style={styles.handle} />
        </View>

        {isLoading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color={GOLD} />
          </View>
        ) : !product ? (
          <View style={styles.center}>
            <Text style={styles.errorText}>Product not found.</Text>
            <TouchableOpacity onPress={dismiss}>
              <Text style={styles.backLink}>Go back</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.content}
            onScroll={handleScroll}
            scrollEventThrottle={16}
          >
            <HeroCarousel
              images={allImages}
              activeIndex={activeIndex}
              heroScrollRef={heroScrollRef}
              onMomentumScrollEnd={handleHeroScroll}
            />

            <ImageFilmstrip
              images={allImages}
              activeIndex={activeIndex}
              thumbScrollRef={thumbScrollRef}
              thumbScales={thumbScales}
              onSelectImage={goToImage}
            />

            {colorOptions.length > 0 ? (
              <ColorPicker
                options={colorOptions}
                selectedColor={selectedColor}
                onSelectColor={handleSelectColor}
              />
            ) : null}

            {/* ── PRODUCT BODY ── */}
            <View style={styles.body}>
              <SizeSelector
                sizes={product.sizes}
                selectedSize={selectedSize}
                onSelectSize={setSelectedSize}
              />

              {/* Title + Stock badge */}
              <View style={styles.titleRow}>
                <Text style={styles.title}>{product.title}</Text>
                {product.stockLabel ? (
                  <View
                    style={[
                      styles.stockBadge,
                      isSoldOut && styles.stockBadgeSoldOut,
                    ]}
                  >
                    <Text
                      style={[
                        styles.stockBadgeText,
                        isSoldOut && styles.stockBadgeTextSoldOut,
                      ]}
                    >
                      {product.stockLabel}
                    </Text>
                  </View>
                ) : null}
              </View>

              <Text style={styles.sku}>SKU: {product.sku}</Text>

              {/* Price + Quantity row */}
              <View style={styles.priceQtyRow}>
                <Text style={styles.price}>
                  {product.price.toFixed(2)}{" "}
                  <Text style={styles.currency}>{product.currency}</Text>
                  <Text style={styles.oldPrice}>
                    {product.originalPrice
                      ? product.originalPrice.toFixed(2)
                      : ""}
                  </Text>
                </Text>

                <QuantitySelector
                  quantity={quantity}
                  onDecrement={decrementQty}
                  onIncrement={incrementQty}
                />
              </View>

              <Text style={styles.sectionLabel}>Description</Text>
              <Text style={styles.description}>{product.description}</Text>

              {/* ── ACTION BUTTONS ROW ── */}
              <View style={styles.actionRow}>
                {/* Customize button */}
                <TouchableOpacity
                  style={[
                    styles.customizeButton,
                    isSoldOut && styles.actionBtnDisabled,
                  ]}
                  activeOpacity={0.85}
                  onPress={handleCustomize}
                  disabled={isSoldOut}
                >
                  <Ionicons
                    name="brush-outline"
                    size={scale(18)}
                    color={isSoldOut ? "#999" : GOLD}
                  />
                  <Text
                    style={[
                      styles.customizeButtonText,
                      isSoldOut && styles.actionBtnDisabledText,
                    ]}
                  >
                    Customize
                  </Text>
                </TouchableOpacity>

                {/* Add to Cart */}
                <TouchableOpacity
                  style={[
                    styles.addButton,
                    isSoldOut && styles.actionBtnDisabled,
                  ]}
                  activeOpacity={0.85}
                  onPress={handleAddToCart}
                  disabled={isSoldOut}
                >
                  <Text
                    style={[
                      styles.addButtonText,
                      isSoldOut && styles.actionBtnDisabledText,
                    ]}
                  >
                    {isSoldOut ? "Sold Out" : "Add to Cart"}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        )}
      </Animated.View>
    </View>
  );
}
