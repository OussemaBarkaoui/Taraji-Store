import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { scale } from '@/shared/utils/responsive';
import { useCart } from '@/features/cart/context/CartContext';
import { showAlert, showConfirm } from '@/shared/components/ConfirmDialog';
import { CartScreensStyles } from './CartScreen.styles';

/**
 * Customized jerseys are all the same base product (home kit). Override the
 * cart's image + title so the line-item reflects the customize flow's
 * artwork instead of whatever the backing Product happens to be.
 */
const CUSTOM_JERSEY_IMAGE = require('@/assets/customization/customization-image.png');
const CUSTOM_JERSEY_TITLE = 'HOME KIT 25-26 STADIUM EDITION';

export default function CartScreen() {
  const router = useRouter();
  const {
    cart,
    cartItems,
    itemCount,
    subtotal,
    shippingFee,
    discount,
    total,
    appliedCoupon,
    updateQuantity,
    removeItem,
    applyCoupon,
    removeCoupon,
  } = useCart();
  const [couponInput, setCouponInput] = useState('');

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

  const handleUpdateQty = (lineId: string | undefined, quantity: number) => {
    if (!lineId) {
      if (__DEV__)
        console.warn('[cart] tried to update a line with no lineId');
      return;
    }
    updateQuantity(lineId, quantity);
  };

  const handleApplyCoupon = async () => {
    const code = couponInput.trim();
    if (!code) {
      showAlert({
        title: 'Empty',
        message: 'Please enter a coupon code',
        tone: 'warning',
      });
      return;
    }

    // Server runs the full 6-step pipeline. On failure, server's message
    // surfaces directly (e.g. "Spend at least 50 TND to use this coupon").
    const result = await applyCoupon(code);
    if (result.ok) {
      setCouponInput('');
      showAlert({
        title: 'Success',
        message: `Coupon ${code.toUpperCase()} applied!`,
        tone: 'success',
      });
    } else {
      showAlert({
        title: 'Invalid coupon',
        message: result.message ?? 'This coupon code is not valid',
        tone: 'warning',
      });
    }
  };

  const hasCustomItems = cartItems.some((i) => i.isCustom);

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
        {cartItems.map((item, index) => {
          // Stable key — falls back to a composite if the backend ever omits lineId.
          const itemKey =
            item.lineId ?? `${item.productId}-${item.size}-${item.color}-${index}`;
          const unitPrice = item.product.price + item.customizationFee;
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
                      color="#C8102E"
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
                          {
                            backgroundColor:
                              item.color === 'White'
                                ? '#eee'
                                : item.color.toLowerCase(),
                          },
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
                          handleUpdateQty(item.lineId, item.quantity - 1)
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
                        onPress={() =>
                          handleUpdateQty(item.lineId, item.quantity + 1)
                        }
                      >
                        <Ionicons name="add" size={scale(16)} color="#fff" />
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              </View>
            </View>
          );
        })}

        {hasCustomItems && (
          <View style={CartScreensStyles.customNotice}>
            <Ionicons
              name="information-circle"
              size={scale(16)}
              color="#e65100"
            />
            <Text style={CartScreensStyles.customNoticeText}>
              Your cart contains customized items that are non-refundable.
            </Text>
          </View>
        )}

        {appliedCoupon && (
          <View style={CartScreensStyles.promoCard}>
            <Ionicons name="pricetag" size={scale(18)} color="#2e7d32" />
            <View style={CartScreensStyles.promoTextWrap}>
              <Text style={CartScreensStyles.promoTitle}>
                {appliedCoupon.code} applied
              </Text>
              <Text style={CartScreensStyles.promoSub}>
                You save {appliedCoupon.discountAmount.toFixed(2)} TND
              </Text>
            </View>
            <TouchableOpacity onPress={() => removeCoupon()}>
              <Ionicons name="close-circle" size={scale(20)} color="#aaa" />
            </TouchableOpacity>
          </View>
        )}

        {!appliedCoupon && (
          <View style={CartScreensStyles.couponInputCard}>
            <TextInput
              style={CartScreensStyles.couponInput}
              placeholder="Enter coupon code"
              placeholderTextColor="#999"
              value={couponInput}
              onChangeText={setCouponInput}
              autoCapitalize="characters"
              autoCorrect={false}
            />
            <TouchableOpacity
              style={CartScreensStyles.applyCouponBtn}
              onPress={handleApplyCoupon}
            >
              <Text style={CartScreensStyles.applyCouponBtnText}>Apply</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={CartScreensStyles.summaryCard}>
          <Text style={CartScreensStyles.summaryTitle}>Order Summary</Text>

          <View style={CartScreensStyles.summaryRow}>
            <Text style={CartScreensStyles.summaryLabel}>
              Subtotal ({itemCount} items)
            </Text>
            <Text style={CartScreensStyles.summaryValue}>
              {subtotal.toFixed(2)} TND
            </Text>
          </View>

          <View style={CartScreensStyles.summaryRow}>
            <Text style={CartScreensStyles.summaryLabel}>Shipping</Text>
            <Text style={CartScreensStyles.summaryValue}>
              {shippingFee.toFixed(2)} TND
            </Text>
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

        <View style={CartScreensStyles.guaranteeRow}>
          <Ionicons
            name="shield-checkmark-outline"
            size={scale(16)}
            color="#2e7d32"
          />
          <Text style={CartScreensStyles.guaranteeText}>
            Secure checkout & 14-day return guarantee
          </Text>
        </View>

        <View style={CartScreensStyles.scrollBottomSpacer} />
      </ScrollView>

      <View style={CartScreensStyles.checkoutBar}>
        <View style={CartScreensStyles.checkoutLeft}>
          <Text style={CartScreensStyles.checkoutTotalLabel}>Total</Text>
          <Text style={CartScreensStyles.checkoutTotal}>
            {total.toFixed(2)} TND
          </Text>
        </View>
        <TouchableOpacity
          style={CartScreensStyles.checkoutBtn}
          activeOpacity={0.85}
          onPress={() => router.push('/checkout')}
        >
          <Text style={CartScreensStyles.checkoutBtnText}>Checkout</Text>
          <Ionicons name="arrow-forward" size={scale(18)} color="#9b1917" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
