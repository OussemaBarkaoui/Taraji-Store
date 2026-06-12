import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { scale, verticalScale } from '@/shared/utils/responsive';
import { useCart } from '@/features/cart/context/CartContext';
import type { CartLine } from '@/features/cart/context/CartContext';
import { useCartRecommendations } from '@/features/product/hooks/useProducts';
import {
  availableColors,
  availableSizesFor,
  DEFAULT_COLOR,
  hasStockData,
} from '@/features/product/lib/stock';
import type { RecommendedProduct } from '@/features/product/types';
import { showConfirm } from '@/shared/components/ConfirmDialog';
import { showToast } from '@/shared/components/Toast';
import { CartScreensStyles } from './CartScreen.styles';

/**
 * Customized jerseys are all the same base product (home kit). Override the
 * cart's image + title so the line-item reflects the customize flow's
 * artwork instead of whatever the backing Product happens to be.
 */
const CUSTOM_JERSEY_IMAGE = require('@/assets/customization/customization-image.png');
const CUSTOM_JERSEY_TITLE = 'HOME KIT 25-26 STADIUM EDITION';

/**
 * Color name → swatch hex. The catalog uses French/English names (e.g.
 * "Rouge & Jaune", "Noir"), which aren't valid CSS colors, so we map them
 * explicitly. Multi-word names fall back to the first recognized token, then
 * to a neutral grey — never a broken/transparent dot.
 */
const COLOR_HEX: Record<string, string> = {
  white: '#eeeeee', blanc: '#eeeeee',
  black: '#1a1a1a', noir: '#1a1a1a',
  red: '#9b1917', rouge: '#9b1917',
  gold: '#f9b418', or: '#f9b418', yellow: '#f9b418', jaune: '#f9b418',
  green: '#2e7d32', vert: '#2e7d32',
  blue: '#1e57c2', bleu: '#1e57c2',
  gray: '#888888', grey: '#888888', gris: '#888888',
};

const resolveSwatch = (name: string): string => {
  const key = name.trim().toLowerCase();
  if (COLOR_HEX[key]) return COLOR_HEX[key];
  for (const token of key.split(/[^a-zà-ÿ]+/)) {
    if (COLOR_HEX[token]) return COLOR_HEX[token];
  }
  return '#bbbbbb';
};

export default function CartScreen() {
  const router = useRouter();
  const {
    cart,
    cartItems,
    isLoading,
    itemCount,
    subtotal,
    shippingFee,
    discount,
    total,
    addToCart,
    updateQuantity,
    removeItem,
  } = useCart();
  const [addingId, setAddingId] = useState<string | null>(null);

  // Upsell recommendations ("frequently bought together"), excluding what's
  // already in the cart. Adding one raises the subtotal → fills the free-
  // shipping bar (the AOV loop).
  const cartProductIds = cartItems.map((i) => i.productId);
  const { data: recsRaw = [] } = useCartRecommendations(cartProductIds);
  const cartIdSet = new Set(cartProductIds);
  // Only show genuine "frequently bought together" items — those with a real
  // co-purchase signal. Drops the backend's best-seller cold-start padding so
  // never-purchased products don't surface random recommendations.
  const recommendations = recsRaw
    .filter(
      (p) =>
        !cartIdSet.has(p.id) &&
        typeof p.coPurchasePct === "number" &&
        p.coPurchasePct > 0,
    )
    .slice(0, 6);

  const handleQuickAdd = async (p: RecommendedProduct) => {
    if (addingId) return;
    // Resolve the first in-stock (color, size); fall back to first variant/size.
    let color = DEFAULT_COLOR;
    let size = '';
    if (hasStockData(p)) {
      color = availableColors(p)[0] ?? DEFAULT_COLOR;
      size = availableSizesFor(p, color)[0] ?? '';
    } else {
      color = p.colorVariants
        ? Object.keys(p.colorVariants)[0] ?? DEFAULT_COLOR
        : DEFAULT_COLOR;
      size = p.sizes?.[0] ?? '';
    }
    // No resolvable size → let the user pick on the product screen.
    if (!size) {
      router.push({ pathname: '/product/[id]', params: { id: p.id } });
      return;
    }
    setAddingId(p.id);
    try {
      await addToCart({
        productId: p.id,
        size,
        color: color || DEFAULT_COLOR,
        quantity: 1,
      });
      showToast({ kind: 'success', title: 'Added to cart' });
    } catch {
      showToast({
        kind: 'warning',
        title: "Couldn't add",
        message: 'Open the product to choose options.',
      });
    } finally {
      setAddingId(null);
    }
  };

  const handleRemove = async (
    lineId: string | undefined,
    isCustom?: boolean,
  ) => {
    if (!lineId) {
      if (__DEV__)
        console.warn('[cart] tried to remove a line with no lineId');
      return;
    }
    const ok = await showConfirm({
      title: 'Remove Item',
      message: isCustom
        ? 'This customized item will be lost. Remove it from your cart?'
        : 'Remove this item from your cart?',
      confirmText: 'Remove',
      tone: 'danger',
    });
    if (ok) removeItem(lineId);
  };

  // `availableQty` is live per-line stock from the server (custom lines = 1).
  const stockIssueMessage = (item: CartLine): string | null => {
    if (item.isCustom) return null;
    if (item.availableQty <= 0) return 'Out of stock — remove to checkout';
    if (item.quantity > item.availableQty)
      return `Only ${item.availableQty} left — reduce quantity`;
    return null;
  };

  const hasStockIssue = cartItems.some((i) => stockIssueMessage(i) !== null);

  // "+" capped at the live available stock, with feedback when the cap is hit.
  const handleIncrease = (item: CartLine) => {
    if (item.quantity >= item.availableQty) {
      showToast({
        kind: 'warning',
        title: 'Stock limit',
        message:
          item.availableQty <= 0
            ? 'This item is out of stock'
            : `Only ${item.availableQty} in stock`,
      });
      return;
    }
    handleUpdateQty(item.lineId, item.quantity + 1);
  };

  const handleUpdateQty = (lineId: string | undefined, quantity: number) => {
    if (!lineId) {
      if (__DEV__)
        console.warn('[cart] tried to update a line with no lineId');
      return;
    }
    updateQuantity(lineId, quantity);
  };

  const hasCustomItems = cartItems.some((i) => i.isCustom);

  // Free-shipping progress (informational — actual shipping is server-computed).
  const FREE_SHIPPING_THRESHOLD = 200;
  const freeShipRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShipQualifies = freeShipRemaining <= 0;
  const freeShipPct = Math.min(1, subtotal / FREE_SHIPPING_THRESHOLD);

  // Initial fetch — show a spinner instead of flashing the empty state.
  if (isLoading && cartItems.length === 0) {
    return (
      <View style={CartScreensStyles.screen}>
        <View style={CartScreensStyles.header}>
          <Text style={CartScreensStyles.headerTitle}>My Cart</Text>
        </View>
        <View style={CartScreensStyles.emptyScreen}>
          <ActivityIndicator size="large" color="#9b1917" />
        </View>
      </View>
    );
  }

  if (cartItems.length === 0) {
    return (
      <View style={CartScreensStyles.screen}>
        <View style={CartScreensStyles.header}>
          <Text style={CartScreensStyles.headerTitle}>My Cart</Text>
          <View style={CartScreensStyles.headerBadge}>
            <Text style={CartScreensStyles.headerBadgeText}>0 items</Text>
          </View>
        </View>
        <View style={CartScreensStyles.emptyScreen}>
          <View style={CartScreensStyles.emptyIconWrap}>
            <Ionicons name="cart-outline" size={scale(64)} color="#ddd" />
          </View>
          <Text style={CartScreensStyles.emptyTitle}>Your Cart is Empty</Text>
          <Text style={CartScreensStyles.emptySubtitle}>
            Explore our collection and add your favorite Taraji gear
          </Text>
          <TouchableOpacity
            style={up.shopBtn}
            activeOpacity={0.85}
            onPress={() => router.push('/home')}
          >
            <Ionicons name="storefront-outline" size={scale(18)} color="#9b1917" />
            <Text style={up.shopBtnText}>Start Shopping</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={CartScreensStyles.screen}>
      <View style={CartScreensStyles.header}>
        <Text style={CartScreensStyles.headerTitle}>My Cart</Text>
        <View style={CartScreensStyles.headerBadge}>
          <Text style={CartScreensStyles.headerBadgeText}>
            {itemCount} {itemCount === 1 ? 'item' : 'items'}
          </Text>
        </View>
      </View>

      <ScrollView
        style={CartScreensStyles.scrollArea}
        contentContainerStyle={CartScreensStyles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Free-shipping progress */}
        <View style={fs.card}>
          <View style={fs.row}>
            <Ionicons
              name={freeShipQualifies ? "checkmark-circle" : "car-outline"}
              size={scale(18)}
              color={freeShipQualifies ? "#2e7d32" : "#9b1917"}
            />
            <Text style={fs.text}>
              {freeShipQualifies ? (
                <Text style={fs.textBold}>You've unlocked free shipping!</Text>
              ) : (
                <>
                  Add{" "}
                  <Text style={fs.textBold}>
                    {freeShipRemaining.toFixed(2)} TND
                  </Text>{" "}
                  more for free shipping
                </>
              )}
            </Text>
          </View>
          <View style={fs.track}>
            <View
              style={[
                fs.fill,
                { width: `${Math.round(freeShipPct * 100)}%` },
                freeShipQualifies && fs.fillDone,
              ]}
            />
          </View>
        </View>

        {cartItems.map((item, index) => {
          // Stable key — falls back to a composite if the backend ever omits lineId.
          const itemKey =
            item.lineId ?? `${item.productId}-${item.size}-${item.color}-${index}`;
          const unitPrice = item.product.price + item.customizationFee;
          const stockMsg = stockIssueMessage(item);
          const customLabel =
            item.customization &&
            [
              item.customization.playerName,
              item.customization.playerNumber
                ? `#${item.customization.playerNumber}`
                : '',
            ]
              .filter(Boolean)
              .join(' ');

          return (
            <View key={itemKey} style={CartScreensStyles.cartItem}>
              <Image
                source={
                  item.isCustom
                    ? CUSTOM_JERSEY_IMAGE
                    : { uri: item.product.thumbnail }
                }
                style={CartScreensStyles.itemImage}
                resizeMode="cover"
              />
              <View style={CartScreensStyles.itemDetails}>
                <View style={CartScreensStyles.itemTopRow}>
                  <View style={{ flex: 1 }}>
                    <Text
                      style={CartScreensStyles.itemTitle}
                      numberOfLines={2}
                    >
                      {item.isCustom ? CUSTOM_JERSEY_TITLE : item.product.title}
                    </Text>
                    {item.isCustom && (
                      <View style={CartScreensStyles.customBadge}>
                        <Ionicons
                          name="color-wand"
                          size={scale(11)}
                          color="#9b1917"
                        />
                        <Text style={CartScreensStyles.customBadgeText}>
                          CUSTOMIZED
                        </Text>
                      </View>
                    )}
                  </View>
                  <TouchableOpacity
                    onPress={() => handleRemove(item.lineId, item.isCustom)}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  >
                    <Ionicons
                      name="trash-outline"
                      size={scale(18)}
                      color="#9b1917"
                    />
                  </TouchableOpacity>
                </View>

                <View style={CartScreensStyles.itemMeta}>
                  <View style={CartScreensStyles.metaBadge}>
                    <Text style={CartScreensStyles.metaBadgeText}>
                      Size: {item.size}
                    </Text>
                  </View>
                  {item.isCustom && customLabel ? (
                    <View
                      style={[
                        CartScreensStyles.metaBadge,
                        CartScreensStyles.customMetaBadge,
                      ]}
                    >
                      <Text
                        style={[
                          CartScreensStyles.metaBadgeText,
                          CartScreensStyles.customMetaText,
                        ]}
                      >
                        {customLabel}
                      </Text>
                    </View>
                  ) : item.color && item.color !== 'Default' ? (
                    <View
                      style={[
                        CartScreensStyles.metaBadge,
                        CartScreensStyles.colorBadge,
                      ]}
                    >
                      <View
                        style={[
                          CartScreensStyles.colorDot,
                          { backgroundColor: resolveSwatch(item.color) },
                        ]}
                      />
                      <Text
                        style={[
                          CartScreensStyles.metaBadgeText,
                          CartScreensStyles.colorBadgeText,
                        ]}
                      >
                        {item.color}
                      </Text>
                    </View>
                  ) : null}
                  {item.isCustom ? (
                    <Text style={CartScreensStyles.nonRefundableLabel}>
                      Non-refundable
                    </Text>
                  ) : (
                    item.product.stockLabel && (
                      <Text style={CartScreensStyles.stockLabel}>
                        {item.product.stockLabel}
                      </Text>
                    )
                  )}
                </View>

                <View style={CartScreensStyles.itemBottomRow}>
                  <Text style={CartScreensStyles.itemPrice}>
                    {(unitPrice * item.quantity).toFixed(2)}{' '}
                    <Text style={CartScreensStyles.itemCurrency}>
                      {item.product.currency}
                    </Text>
                  </Text>
                  {item.isCustom ? (
                    <View style={CartScreensStyles.qtyLockedWrap}>
                      <Ionicons
                        name="lock-closed"
                        size={scale(11)}
                        color="#999"
                      />
                      <Text style={CartScreensStyles.qtyLockedText}>
                        Qty {item.quantity}
                      </Text>
                    </View>
                  ) : (
                    <View style={CartScreensStyles.quantityControls}>
                      <TouchableOpacity
                        style={CartScreensStyles.qtyBtn}
                        onPress={() =>
                          item.quantity <= 1
                            ? handleRemove(item.lineId, item.isCustom)
                            : handleUpdateQty(item.lineId, item.quantity - 1)
                        }
                      >
                        <Ionicons name="remove" size={scale(16)} color="#333" />
                      </TouchableOpacity>
                      <Text style={CartScreensStyles.qtyValue}>
                        {item.quantity}
                      </Text>
                      <TouchableOpacity
                        style={[
                          CartScreensStyles.qtyBtn,
                          CartScreensStyles.qtyBtnPlus,
                        ]}
                        onPress={() => handleIncrease(item)}
                      >
                        <Ionicons name="add" size={scale(16)} color="#fff" />
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
                {stockMsg && (
                  <View style={up.lineStockWarn}>
                    <Ionicons
                      name="alert-circle"
                      size={scale(13)}
                      color="#c0392b"
                    />
                    <Text style={up.lineStockWarnText}>{stockMsg}</Text>
                  </View>
                )}
              </View>
            </View>
          );
        })}


        {/* Dynamic upsells — frequently bought together */}
        {recommendations.length > 0 && (
          <View style={up.section}>
            <Text style={up.heading}>Frequently bought together</Text>
            {recommendations.map((p) => {
              const busy = addingId === p.id;
              const anyAdding = addingId !== null;
              const hasOld = !!p.originalPrice && p.originalPrice > p.price;
              return (
                <TouchableOpacity
                  key={p.id}
                  style={up.card}
                  activeOpacity={0.8}
                  disabled={anyAdding}
                  onPress={() =>
                    router.push({
                      pathname: "/product/[id]",
                      params: { id: p.id },
                    })
                  }
                >
                  <Image
                    source={{ uri: p.thumbnail }}
                    style={up.image}
                    resizeMode="cover"
                  />
                  <View style={up.info}>
                    <Text style={up.title} numberOfLines={2}>
                      {p.title}
                    </Text>
                    <Text style={up.copurchase}>
                      {Math.round(p.coPurchasePct ?? 0)}% also bought this
                    </Text>
                    <View style={up.priceRow}>
                      {hasOld && (
                        <Text style={up.oldPrice}>
                          {p.originalPrice!.toFixed(2)}
                        </Text>
                      )}
                      <Text style={up.price}>
                        {p.price.toFixed(2)} {p.currency}
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity
                    style={[up.addBtn, anyAdding && !busy && up.addBtnDim]}
                    activeOpacity={0.85}
                    disabled={anyAdding}
                    onPress={() => handleQuickAdd(p)}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  >
                    {busy ? (
                      <ActivityIndicator size="small" color="#9b1917" />
                    ) : (
                      <Ionicons name="add" size={scale(20)} color="#fff" />
                    )}
                  </TouchableOpacity>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        <View style={CartScreensStyles.summaryCard}>
          <Text style={CartScreensStyles.summaryTitle}>Order Summary</Text>

          <View style={CartScreensStyles.summaryRow}>
            <Text style={CartScreensStyles.summaryLabel}>
              Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})
            </Text>
            <Text style={CartScreensStyles.summaryValue}>
              {subtotal.toFixed(2)} TND
            </Text>
          </View>

          <View style={CartScreensStyles.summaryRow}>
            <Text style={CartScreensStyles.summaryLabel}>Shipping</Text>
            {shippingFee > 0 ? (
              <Text style={CartScreensStyles.summaryValue}>
                {shippingFee.toFixed(2)} TND
              </Text>
            ) : (
              <Text style={[CartScreensStyles.summaryValue, fs.freeLabel]}>
                Free
              </Text>
            )}
          </View>

          {discount > 0 && (
            <View style={CartScreensStyles.summaryRow}>
              <Text
                style={[
                  CartScreensStyles.summaryLabel,
                  CartScreensStyles.discountLabel,
                ]}
              >
                Promo Discount
              </Text>
              <Text
                style={[
                  CartScreensStyles.summaryValue,
                  CartScreensStyles.discountValue,
                ]}
              >
                -{discount.toFixed(2)} TND
              </Text>
            </View>
          )}

          <View style={CartScreensStyles.summaryDivider} />

          <View style={CartScreensStyles.summaryRow}>
            <Text style={CartScreensStyles.totalLabel}>Total</Text>
            <Text style={CartScreensStyles.totalValue}>
              {total.toFixed(2)} TND
            </Text>
          </View>
        </View>

        <View style={CartScreensStyles.scrollBottomSpacer} />
      </ScrollView>

      {hasStockIssue && (
        <View style={up.stockBanner}>
          <Ionicons name="alert-circle" size={scale(15)} color="#c0392b" />
          <Text style={up.stockBannerText}>
            Remove or reduce out-of-stock items to continue
          </Text>
        </View>
      )}

      {/* Trust badges — real features, sitting right above the CTA */}
      <View style={up.trustBar}>
        <View style={up.trustItem}>
          <Ionicons name="shield-checkmark" size={scale(15)} color="#2e7d32" />
          <Text style={up.trustText}>Secure checkout</Text>
        </View>
        <View style={up.trustItem}>
          <Ionicons name="refresh" size={scale(15)} color="#2e7d32" />
          <Text style={up.trustText}>14-day returns</Text>
        </View>
        <View style={up.trustItem}>
          <Ionicons name="cash-outline" size={scale(15)} color="#2e7d32" />
          <Text style={up.trustText}>Cash on delivery</Text>
        </View>
      </View>

      <View style={CartScreensStyles.checkoutBar}>
        <TouchableOpacity
          style={[
            CartScreensStyles.checkoutBtn,
            up.checkoutBtnFull,
            hasStockIssue && up.checkoutDisabled,
          ]}
          activeOpacity={0.85}
          disabled={hasStockIssue}
          onPress={() => router.push('/checkout')}
        >
          <Ionicons name="lock-closed" size={scale(16)} color="#9b1917" />
          <Text style={CartScreensStyles.checkoutBtnText}>Secure Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const fs = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: scale(14),
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(14),
    marginBottom: verticalScale(14),
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(8),
    marginBottom: verticalScale(10),
  },
  text: {
    flex: 1,
    fontSize: scale(12.5),
    color: "#444",
  },
  textBold: {
    fontWeight: "800",
    color: "#1a1a1a",
  },
  track: {
    height: verticalScale(8),
    borderRadius: scale(4),
    backgroundColor: "#eee",
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: scale(4),
    backgroundColor: "#f9b418",
  },
  fillDone: {
    backgroundColor: "#2e7d32",
  },
  freeLabel: {
    color: "#2e7d32",
    fontWeight: "800",
  },
});

const up = StyleSheet.create({
  section: {
    marginBottom: verticalScale(14),
  },
  heading: {
    fontSize: scale(13),
    fontWeight: "800",
    color: "#1a1a1a",
    marginBottom: verticalScale(10),
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: scale(14),
    padding: scale(10),
    marginBottom: verticalScale(8),
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  image: {
    width: scale(52),
    height: scale(52),
    borderRadius: scale(10),
    backgroundColor: "#f2f2f2",
    marginRight: scale(12),
  },
  info: { flex: 1 },
  title: { fontSize: scale(12.5), fontWeight: "700", color: "#1a1a1a" },
  copurchase: {
    fontSize: scale(10.5),
    color: "#2e7d32",
    fontWeight: "700",
    marginTop: verticalScale(2),
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(6),
    marginTop: verticalScale(4),
  },
  oldPrice: {
    fontSize: scale(11),
    color: "#aaa",
    textDecorationLine: "line-through",
  },
  price: { fontSize: scale(13), fontWeight: "900", color: "#9b1917" },
  addBtn: {
    width: scale(34),
    height: scale(34),
    borderRadius: scale(17),
    backgroundColor: "#9b1917",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: scale(10),
  },
  addBtnDim: {
    opacity: 0.4,
  },
  lineStockWarn: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(5),
    marginTop: verticalScale(8),
  },
  lineStockWarnText: {
    fontSize: scale(11),
    color: "#c0392b",
    fontWeight: "700",
  },
  stockBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: scale(6),
    backgroundColor: "#fdecea",
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(16),
  },
  stockBannerText: {
    fontSize: scale(11.5),
    color: "#c0392b",
    fontWeight: "700",
  },
  checkoutDisabled: {
    opacity: 0.5,
  },
  checkoutBtnFull: {
    flex: 1,
    justifyContent: "center",
  },
  trustBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(16),
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  trustItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(4),
  },
  trustText: {
    fontSize: scale(10.5),
    color: "#555",
    fontWeight: "600",
  },
  shopBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(8),
    backgroundColor: "#f9b418",
    paddingHorizontal: scale(28),
    paddingVertical: verticalScale(13),
    borderRadius: scale(14),
    marginTop: verticalScale(24),
    elevation: 3,
    shadowColor: "#f9b418",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  shopBtnText: {
    fontSize: scale(15),
    fontWeight: "700",
    color: "#9b1917",
  },
});
