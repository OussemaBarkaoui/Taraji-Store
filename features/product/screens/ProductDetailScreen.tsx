import {
  Animated,
  Dimensions,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  PanResponder,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { useCallback, useRef, useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { products } from '@/features/product/data/products';
import { scale, verticalScale } from '@/shared/utils/responsive';
import { useCart } from '@/features/cart/context/CartContext';

const SCREEN_WIDTH = Dimensions.get('window').width;
const SCREEN_HEIGHT = Dimensions.get('window').height;
const SHEET_HEIGHT = SCREEN_HEIGHT * 0.91;
const DISMISS_THRESHOLD = 80;
const OVERSCROLL_DISMISS = 55;
const HERO_HEIGHT = verticalScale(340);

const GOLD = '#f9b418';
const DARK_RED = '#9b1917';
const RED = '#C8102E';

const COLOR_OPTIONS = [
  { label: 'Red',   hex: '#C8102E' },
  { label: 'Black', hex: '#111111' },
  { label: 'White', hex: '#FFFFFF' },
  { label: 'Gold',  hex: '#f9b418' },
];

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const product = products.find((p) => p.id === id);
  const { addToCart } = useCart();

  const allImages = product ? [product.heroImage, ...(product.gallery ?? [])] : [];

  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(COLOR_OPTIONS[0].label);
  const [selectedSize, setSelectedSize] = useState('');

  const translateY = useRef(new Animated.Value(0)).current;
  const heroScrollRef = useRef<ScrollView>(null);
  const thumbScrollRef = useRef<ScrollView>(null);

  const thumbScales = useRef(
    allImages.map((_, i) => new Animated.Value(i === 0 ? 1 : 0.85))
  ).current;

  const dismiss = useCallback(() => {
    if (router.canGoBack()) router.back();
    else router.replace('/(tabs)/home');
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
    })
  ).current;

  const handleScroll = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (e.nativeEvent.contentOffset.y < -OVERSCROLL_DISMISS) closeSheet();
    },
    [closeSheet]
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
    [thumbScales]
  );

  const handleHeroScroll = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const page = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
      activateIndex(page);
    },
    [activateIndex]
  );

  const goToImage = useCallback(
    (index: number) => {
      heroScrollRef.current?.scrollTo({ x: index * SCREEN_WIDTH, animated: true });
      activateIndex(index);
    },
    [activateIndex]
  );

  const decrementQty = useCallback(() => setQuantity((q) => Math.max(1, q - 1)), []);
  const incrementQty = useCallback(() => setQuantity((q) => q + 1), []);

  const handleAddToCart = useCallback(() => {
    if (!product) return;
    addToCart({
      productId: product.id,
      size: selectedSize || (product.sizes[0] ?? 'TU'),
      color: selectedColor,
      quantity,
    });
    dismiss();
  }, [addToCart, product, selectedColor, selectedSize, quantity, dismiss]);

  /*const handleCustomize = useCallback(() => {
    router.push({
      pathname: '/customize',
      params: { productId: id },
    });
  }, [router, id]);*/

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

        {!product ? (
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
            {/* ── HERO CAROUSEL ── */}
            <View style={styles.heroWrapper}>
              <ScrollView
                ref={heroScrollRef}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onMomentumScrollEnd={handleHeroScroll}
                scrollEventThrottle={16}
                decelerationRate="fast"
                style={styles.heroScroll}
              >
                {allImages.map((img, i) => (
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

              {allImages.length > 1 && (
                <View style={styles.counterBadge}>
                  <Text style={styles.counterText}>
                    {activeIndex + 1} / {allImages.length}
                  </Text>
                </View>
              )}

              {allImages.length > 1 && (
                <View style={styles.dotsRow}>
                  {allImages.map((_, i) => (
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

            {/* ── FILMSTRIP GALLERY ── */}
            {allImages.length > 1 && (
              <ScrollView
                ref={thumbScrollRef}
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.filmstrip}
                contentContainerStyle={styles.filmstripContent}
              >
                {allImages.map((img, i) => {
                  const isActive = i === activeIndex;
                  return (
                    <TouchableOpacity
                      key={i}
                      onPress={() => goToImage(i)}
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
            )}

            {/* ── COLORS (Under Images) ── */}
            <View style={styles.colorSection}>
              <Text style={styles.sectionLabel}>Color</Text>
              <View style={styles.colorRow}>
                {COLOR_OPTIONS.map((c) => {
                  const isActive = c.label === selectedColor;
                  return (
                    <TouchableOpacity
                      key={c.label}
                      onPress={() => setSelectedColor(c.label)}
                      activeOpacity={0.8}
                      style={[
                        styles.colorSwatch,
                        { backgroundColor: c.hex },
                        isActive && styles.colorSwatchActive,
                        c.hex === '#FFFFFF' && styles.colorSwatchWhite,
                      ]}
                    >
                      {isActive && (
                        <Ionicons
                          name="checkmark"
                          size={scale(14)}
                          color={
                            c.hex === '#FFFFFF' || c.hex === '#f9b418' ? '#333' : '#fff'
                          }
                        />
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
              <Text style={styles.colorLabel}>{selectedColor}</Text>
            </View>

            {/* ── PRODUCT BODY ── */}
            <View style={styles.body}>
              {/* Title + Stock badge */}
              <View style={styles.titleRow}>
                <Text style={styles.title}>{product.title}</Text>
                {product.stockLabel ? (
                  <View style={styles.stockBadge}>
                    <Text style={styles.stockBadgeText}>{product.stockLabel}</Text>
                  </View>
                ) : null}
              </View>

              <Text style={styles.sku}>SKU: {product.sku}</Text>

              {/* Price + Quantity row */}
              <View style={styles.priceQtyRow}>
                <Text style={styles.price}>
                  {product.price.toFixed(2)}{' '}
                  <Text style={styles.currency}>{product.currency}</Text>
                </Text>

                {/* ── QUANTITY SELECTOR ── */}
                <View style={styles.qtyWrapper}>
                  <TouchableOpacity
                    style={[styles.qtyBtn, quantity <= 1 && styles.qtyBtnDisabled]}
                    onPress={decrementQty}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.qtyBtnText}>−</Text>
                  </TouchableOpacity>
                  <View style={styles.qtyDisplay}>
                    <Text style={styles.qtyValue}>{quantity}</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.qtyBtn}
                    onPress={incrementQty}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.qtyBtnText}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <Text style={styles.sectionLabel}>Description</Text>
              <Text style={styles.description}>{product.description}</Text>

              {/* ── SIZES ── */}
              {product.sizes.length > 0 && (
                <>
                  <Text style={styles.sectionLabel}>Sizes</Text>
                  <View style={styles.sizeRow}>
                    {product.sizes.map((size) => {
                      const isActive = selectedSize === size;
                      return (
                        <TouchableOpacity
                          key={size}
                          style={[styles.sizeChip, isActive && styles.sizeChipActive]}
                          activeOpacity={0.7}
                          onPress={() => setSelectedSize(size)}
                        >
                          <Text style={[styles.sizeText, isActive && styles.sizeTextActive]}>
                            {size}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </>
              )}

              {/* ── ACTION BUTTONS ROW ── */}
              <View style={styles.actionRow}>
                {/* Customize button */}
                <TouchableOpacity
                  style={styles.customizeButton}
                  activeOpacity={0.85}
                >
                  <Ionicons name="brush-outline" size={scale(18)} color={GOLD} />
                  <Text style={styles.customizeButtonText}>Customize</Text>
                </TouchableOpacity>

                {/* Add to Cart */}
                <TouchableOpacity
                  style={styles.addButton}
                  activeOpacity={0.85}
                  onPress={handleAddToCart}
                >
                  <Text style={styles.addButtonText}>
                    Add {quantity > 1 ? `${quantity} ` : ''}to Cart
                    {quantity > 1
                      ? ` · ${(product.price * quantity).toFixed(2)} ${product.currency}`
                      : ''}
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

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'transparent',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  sheet: {
    height: SHEET_HEIGHT,
    backgroundColor: '#fff',
    borderTopLeftRadius: scale(28),
    borderTopRightRadius: scale(28),
    overflow: 'hidden',
  },
  handleWrapper: {
    alignItems: 'center',
    paddingVertical: verticalScale(12),
    zIndex: 10,
  },
  handle: {
    width: scale(40),
    height: 4,
    borderRadius: 2,
    backgroundColor: '#ddd',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: { fontSize: scale(16), color: '#333' },
  backLink: {
    marginTop: verticalScale(8),
    fontSize: scale(14),
    color: RED,
  },
  content: {
    paddingBottom: verticalScale(48),
  },

  // ── HERO CAROUSEL ──
  heroWrapper: {
    width: SCREEN_WIDTH,
    height: HERO_HEIGHT,
    marginBottom: verticalScale(14),
  },
  heroScroll: {
    width: SCREEN_WIDTH,
    height: HERO_HEIGHT,
  },
  heroSlide: {
    width: SCREEN_WIDTH,
    height: HERO_HEIGHT,
    paddingHorizontal: scale(20),
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroImageContainer: {
    width: '100%',
    height: '100%',
    backgroundColor: '#f5f5f5',
    borderRadius: scale(24),
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  heroImage: {
    width: '90%',
    height: '90%',
  },
  counterBadge: {
    position: 'absolute',
    top: verticalScale(14),
    right: scale(32),
    backgroundColor: 'rgba(0,0,0,0.45)',
    borderRadius: scale(20),
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(4),
  },
  counterText: {
    color: '#fff',
    fontSize: scale(11),
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  dotsRow: {
    position: 'absolute',
    bottom: verticalScale(10),
    alignSelf: 'center',
    flexDirection: 'row',
    gap: scale(6),
  },
  dot: {
    height: scale(6),
    borderRadius: scale(3),
  },
  dotActive: {
    width: scale(20),
    backgroundColor: GOLD,
  },
  dotInactive: {
    width: scale(6),
    backgroundColor: 'rgba(0,0,0,0.2)',
  },

  // ── FILMSTRIP ──
  filmstrip: {
    marginBottom: verticalScale(20),
  },
  filmstripContent: {
    paddingHorizontal: scale(20),
    gap: scale(10),
    alignItems: 'center',
  },
  thumbFrame: {
    borderRadius: scale(16),
    overflow: 'hidden',
    width: scale(72),
    height: scale(72),
    backgroundColor: '#f0f0f0',
  },
  thumbFrameActive: {
    borderWidth: 2.5,
    borderColor: GOLD,
    shadowColor: RED,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
  thumbFrameInactive: {
    borderWidth: 1.5,
    borderColor: '#e8e8e8',
  },
  thumbImage: {
    width: '100%',
    height: '100%',
  },
  thumbDimOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  thumbActiveTick: {
    position: 'absolute',
    bottom: scale(5),
    right: scale(5),
    backgroundColor: GOLD,
    borderRadius: scale(9),
    width: scale(18),
    height: scale(18),
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbTickIcon: {
    color: RED,
    fontSize: scale(10),
    fontWeight: '900',
  },

  // ── BODY ──
  body: {
    paddingHorizontal: scale(20),
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: scale(10),
    marginBottom: verticalScale(4),
  },
  title: {
    flexShrink: 1,
    fontSize: scale(20),
    fontWeight: '800',
    color: '#111',
    lineHeight: scale(28),
  },
  stockBadge: {
    backgroundColor: '#e8f5e9',
    borderRadius: scale(8),
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(5),
    alignSelf: 'flex-start',
    marginTop: verticalScale(3),
    flexShrink: 0,
  },
  stockBadgeText: {
    fontSize: scale(11),
    fontWeight: '700',
    color: '#2e7d32',
  },
  sku: {
    fontSize: scale(12),
    color: '#999',
    marginBottom: verticalScale(10),
  },

  // ── Price + Quantity ──
  priceQtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: verticalScale(4),
  },
  price: {
    fontSize: scale(26),
    fontWeight: '900',
    color: GOLD,
  },
  currency: {
    fontSize: scale(14),
    fontWeight: '600',
    color: GOLD,
  },

  // ── QUANTITY SELECTOR ──
  qtyWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: scale(14),
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: '#ebebeb',
  },
  qtyBtn: {
    width: scale(38),
    height: scale(38),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  qtyBtnDisabled: {
    opacity: 0.35,
  },
  qtyBtnText: {
    fontSize: scale(20),
    fontWeight: '700',
    color: GOLD,
    lineHeight: scale(22),
  },
  qtyDisplay: {
    width: scale(38),
    height: scale(38),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
  },
  qtyValue: {
    fontSize: scale(15),
    fontWeight: '800',
    color: '#111',
  },

  sectionLabel: {
    fontSize: scale(11),
    fontWeight: '800',
    color: '#aaa',
    marginTop: verticalScale(18),
    marginBottom: verticalScale(8),
    textTransform: 'uppercase',
    letterSpacing: 1.4,
  },
  description: {
    fontSize: scale(14),
    color: '#555',
    lineHeight: scale(22),
  },

  // ── SIZES ──
  sizeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: scale(8),
  },
  sizeChip: {
    borderWidth: 1.5,
    borderColor: '#e0e0e0',
    borderRadius: scale(10),
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(8),
    backgroundColor: '#fafafa',
  },
  sizeChipActive: {
    borderColor: GOLD,
    backgroundColor: '#fff8e1',
  },
  sizeText: {
    fontSize: scale(14),
    color: '#333',
    fontWeight: '600',
  },
  sizeTextActive: {
    color: RED,
    fontWeight: '800',
  },

  // ── COLORS ──
  colorSection: {
    paddingHorizontal: scale(20),
    marginTop: verticalScale(16),
    marginBottom: verticalScale(16),
  },
  colorRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: scale(12),
  },
  colorSwatch: {
    width: scale(36),
    height: scale(36),
    borderRadius: scale(18),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  colorSwatchActive: {},
  colorSwatchWhite: {
    borderWidth: 1.5,
    borderColor: '#ddd',
  },
  colorLabel: {
    marginTop: verticalScale(6),
    fontSize: scale(12),
    fontWeight: '600',
    color: '#666',
  },

  // ── ACTION ROW ──
  actionRow: {
    flexDirection: 'row',
    gap: scale(12),
    marginTop: verticalScale(28),
  },
  customizeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: scale(6),
    borderRadius: scale(16),
    paddingVertical: verticalScale(17),
    paddingHorizontal: scale(20),
    borderWidth: 2,
    borderColor: GOLD,
    backgroundColor: '#111',
  },
  customizeButtonText: {
    color: GOLD,
    fontSize: scale(14),
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  addButton: {
    flex: 1,
    backgroundColor: GOLD,
    borderRadius: scale(16),
    paddingVertical: verticalScale(17),
    alignItems: 'center',
    shadowColor: RED,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 5,
  },
  addButtonText: {
    color: RED,
    fontSize: scale(16),
    fontWeight: '800',
    letterSpacing: 0.6,
  },
});