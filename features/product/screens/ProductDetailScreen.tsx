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
import { showToast } from "@/shared/components/Toast";
import { useTranslation } from "react-i18next";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useProduct } from "@/features/product/hooks/useProducts";
import { scale } from "@/shared/utils/responsive";
import { useCart } from "@/features/cart/context/CartContext";
import { ApiError } from "@/features/auth/api/client";
import {
  availableColors as getAvailableColors,
  availableSizesFor,
  DEFAULT_COLOR,
  hasStockData,
  isCombinationInStock,
  isFullySoldOut as getIsFullySoldOut,
  stockLabelText,
} from "@/features/product/lib/stock";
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
  const { t } = useTranslation();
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

  /* ── Per-combo stock ──────────────────────────────────────────
   * `stock` is the source of truth for which buttons are tappable. When the
   * product has no `stock` array (older responses), `hasStock` is false and we
   * fall back to legacy behavior: nothing is disabled, no auto-selection. */
  const hasStock = hasStockData(product);
  // Products without colorVariants key their stock under "Default".
  const effectiveColor = colorOptions.length > 0 ? selectedColor : DEFAULT_COLOR;

  const availableColorList = useMemo(
    () => (hasStock ? getAvailableColors(product) : undefined),
    [product, hasStock],
  );

  const availableSizeList = useMemo(
    () => (hasStock ? availableSizesFor(product, effectiveColor) : undefined),
    [product, hasStock, effectiveColor],
  );

  const fullySoldOut = getIsFullySoldOut(product);

  /* ── Pre-select the first in-stock (color, size) combo on load ──
   * Runs once per product. If nothing is in stock we leave selections empty
   * and the screen renders the sold-out state. Legacy products (no stock data)
   * keep the old behavior: no auto-selection. */
  const didInitRef = useRef<string | null>(null);
  useEffect(() => {
    if (!product || !hasStock) return;
    if (didInitRef.current === product.id) return;
    didInitRef.current = product.id;

    const hasVariants = colorOptions.length > 0;
    const initialColor = hasVariants
      ? (getAvailableColors(product)[0] ?? "")
      : DEFAULT_COLOR;
    const initialSize = availableSizesFor(product, initialColor)[0] ?? "";

    if (hasVariants) setSelectedColor(initialColor);
    setSelectedSize(initialSize);
  }, [product, hasStock, colorOptions.length]);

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

      // Re-evaluate size for the new color: a size in stock for the old color
      // may be sold out for this one. Keep the current size if still available,
      // otherwise fall back to the first in-stock size (or clear).
      if (hasStockData(product)) {
        const sizes = availableSizesFor(product, color);
        setSelectedSize((prev) =>
          sizes.includes(prev) ? prev : (sizes[0] ?? ""),
        );
      }

      setActiveIndex(0);
      activeIndexRef.current = 0;
      heroScrollRef.current?.scrollTo({ x: 0, animated: false });
      thumbScrollRef.current?.scrollTo({ x: 0, animated: false });
      thumbScales.forEach((s, i) => s.setValue(i === 0 ? 1 : 0.85));
    },
    [thumbScales, product],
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

  // Is the currently selected (color, size) buyable? With stock data, check the
  // exact combo. Without it (legacy), fall back to the coarse stockLabel.
  const selectedComboInStock = hasStock
    ? Boolean(selectedSize) &&
      isCombinationInStock(product, effectiveColor, selectedSize)
    : !isSoldOut;

  // Disabled unless: not fully sold out, a size is chosen, and the combo has stock.
  const canAddToCart =
    Boolean(product) && !fullySoldOut && Boolean(selectedSize) && selectedComboInStock;

  const handleAddToCart = useCallback(async () => {
    if (!product) return;
    if (fullySoldOut) return;

    const missing: string[] = [];
    if (colorOptions.length > 0 && !selectedColor)
      missing.push(t("product.colorWord"));
    if (!selectedSize) missing.push(t("product.sizeWord"));
    if (missing.length > 0) {
      showAlert({
        title: t("product.selectionRequired"),
        message: t("product.selectBefore", {
          fields: missing.join(` ${t("product.and")} `),
        }),
        tone: "warning",
      });
      return;
    }

    // Defense in depth: never POST a sold-out combo.
    if (hasStock && !isCombinationInStock(product, effectiveColor, selectedSize)) {
      showToast({
        kind: "warning",
        title: t("product.justSoldOut"),
      });
      return;
    }

    try {
      await addToCart({
        productId: product.id,
        size: selectedSize,
        // Backend rejects empty color. For products without color variants,
        // fall back to "Default" so dedup on (productId, size, color) still works.
        color: selectedColor || DEFAULT_COLOR,
        quantity,
      });
      dismiss();
    } catch (err) {
      // Stock raced out between fetch and POST — backend rejected with 422.
      if (err instanceof ApiError && err.status === 422) {
        showToast({
          kind: "warning",
          title: t("product.justSoldOut"),
        });
        return;
      }
      throw err;
    }
  }, [
    addToCart,
    product,
    selectedColor,
    selectedSize,
    quantity,
    dismiss,
    colorOptions.length,
    fullySoldOut,
    hasStock,
    effectiveColor,
    t,
  ]);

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
            <Text style={styles.errorText}>{t("product.notFound")}</Text>
            <TouchableOpacity onPress={dismiss}>
              <Text style={styles.backLink}>{t("product.goBack")}</Text>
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
                availableColors={availableColorList}
              />
            ) : null}

            {/* ── PRODUCT BODY ── */}
            <View style={styles.body}>
              <SizeSelector
                sizes={product.sizes}
                selectedSize={selectedSize}
                onSelectSize={setSelectedSize}
                availableSizes={availableSizeList}
              />

              {/* Title + Stock badge */}
              <View style={styles.titleRow}>
                <Text style={styles.title}>{product.title}</Text>
                {product.stockLabel ? (
                  <View
                    style={[
                      styles.stockBadge,
                      product.stockLabel === "Sold Out" &&
                        styles.stockBadgeSoldOut,
                      product.stockLabel === "Limited" &&
                        styles.stockBadgeLimited,
                    ]}
                  >
                    <Text
                      style={[
                        styles.stockBadgeText,
                        product.stockLabel === "Sold Out" &&
                          styles.stockBadgeTextSoldOut,
                        product.stockLabel === "Limited" &&
                          styles.stockBadgeTextLimited,
                      ]}
                    >
                      {stockLabelText(product.stockLabel, t)}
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

              <Text style={styles.sectionLabel}>{t("product.description")}</Text>
              <Text style={styles.description}>{product.description}</Text>

              {/* ── ACTION BUTTONS ROW ── */}
              {fullySoldOut ? (
                // Fully sold out: no buyable combo — hide Add-to-Cart entirely.
                <View style={styles.soldOutEmpty}>
                  <Ionicons
                    name="ban-outline"
                    size={scale(18)}
                    color="#c62828"
                  />
                  <Text style={styles.soldOutEmptyText}>
                    {t("product.soldOutProduct")}
                  </Text>
                </View>
              ) : (
                <View style={styles.actionRow}>
                  {/* Add to Cart — disabled when the selected combo has no stock */}
                  <TouchableOpacity
                    style={[
                      styles.addButton,
                      !canAddToCart && styles.actionBtnDisabled,
                    ]}
                    activeOpacity={0.85}
                    onPress={handleAddToCart}
                    disabled={!canAddToCart}
                  >
                    <Text
                      style={[
                        styles.addButtonText,
                        !canAddToCart && styles.actionBtnDisabledText,
                      ]}
                    >
                      {!selectedComboInStock && selectedSize
                        ? t("product.soldOut")
                        : t("product.addToCart")}
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </ScrollView>
        )}
      </Animated.View>
    </View>
  );
}
