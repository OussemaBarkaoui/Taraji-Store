import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { scale } from '@/shared/utils/responsive';
import { useCart } from '@/features/cart/context/CartContext';
import type { CartLine } from '@/features/cart/context/CartContext';
import { useCartRecommendations } from '@/features/product/hooks/useProducts';
import {
  availableColors,
  availableSizesFor,
  DEFAULT_COLOR,
  hasStockData,
  productColors,
} from '@/features/product/lib/stock';
import type { RecommendedProduct } from '@/features/product/types';
import { showConfirm } from '@/shared/components/ConfirmDialog';
import { showToast } from '@/shared/components/Toast';
import { CartLineItem } from '../components/CartLineItem';
import { CartTrustBadges } from '../components/CartTrustBadges';
import { CartUpsells } from '../components/CartUpsells';
import { FreeShippingBar } from '../components/FreeShippingBar';
import { CartScreensStyles as s } from './CartScreen.styles';

export default function CartScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const {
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
  // already in the cart. Only genuine co-purchase items (drop best-seller
  // cold-start padding so never-purchased products don't surface randoms).
  const cartProductIds = cartItems.map((i) => i.productId);
  const { data: recsRaw = [] } = useCartRecommendations(cartProductIds);
  const cartIdSet = new Set(cartProductIds);
  const recommendations = recsRaw
    .filter(
      (p) =>
        !cartIdSet.has(p.id) &&
        typeof p.coPurchasePct === 'number' &&
        p.coPurchasePct > 0,
    )
    // Strongest co-purchase signal first, capped at 3.
    .sort((a, b) => (b.coPurchasePct ?? 0) - (a.coPurchasePct ?? 0))
    .slice(0, 1);

  const handleQuickAdd = async (p: RecommendedProduct) => {
    if (addingId) return;
    // Resolve the first in-stock (color, size); fall back to first variant/size.
    let color = DEFAULT_COLOR;
    let size = '';
    if (hasStockData(p)) {
      color = availableColors(p)[0] ?? DEFAULT_COLOR;
      size = availableSizesFor(p, color)[0] ?? '';
    } else {
      // Slim list payload has no per-combo stock — fall back to the first
      // known color/size (backend excludes sold-out from recommendations).
      color = productColors(p)?.[0] ?? DEFAULT_COLOR;
      size = p.sizes?.[0] ?? '';
    }
    // No resolvable size → let the user pick on the product screen.
    if (!size) {
      router.push({ pathname: '/product/[id]', params: { id: p.id } });
      return;
    }
    setAddingId(p.id);
    try {
      await addToCart({ productId: p.id, size, color: color || DEFAULT_COLOR, quantity: 1 });
      showToast({ kind: 'success', title: t('cart.addedToCart') });
    } catch {
      showToast({
        kind: 'warning',
        title: t('cart.couldntAdd'),
        message: t('cart.couldntAddMsg'),
      });
    } finally {
      setAddingId(null);
    }
  };

  const handleRemove = async (item: CartLine) => {
    if (!item.lineId) return;
    const ok = await showConfirm({
      title: t('cart.removeTitle'),
      message: item.isCustom ? t('cart.removeMsgCustom') : t('cart.removeMsg'),
      confirmText: t('common.remove'),
      tone: 'danger',
    });
    if (ok) removeItem(item.lineId);
  };

  // "+" capped at the live available stock, with feedback when the cap is hit.
  const handleIncrease = (item: CartLine) => {
    if (item.quantity >= item.availableQty) {
      showToast({
        kind: 'warning',
        title: t('cart.stockLimit'),
        message:
          item.availableQty <= 0
            ? t('cart.itemOutOfStock')
            : t('cart.onlyInStock', { n: item.availableQty }),
      });
      return;
    }
    if (item.lineId) updateQuantity(item.lineId, item.quantity + 1);
  };

  // "−" at qty 1 routes to the remove confirm instead of a silent delete.
  const handleDecrease = (item: CartLine) => {
    if (!item.lineId) return;
    if (item.quantity <= 1) handleRemove(item);
    else updateQuantity(item.lineId, item.quantity - 1);
  };

  // `availableQty` is live per-line stock from the server (custom lines = 1).
  const stockIssueMessage = (item: CartLine): string | null => {
    if (item.isCustom) return null;
    if (item.availableQty <= 0) return t('cart.outOfStock');
    if (item.quantity > item.availableQty)
      return t('cart.onlyLeft', { n: item.availableQty });
    return null;
  };

  const hasStockIssue = cartItems.some((i) => stockIssueMessage(i) !== null);

  // Initial fetch — show a spinner instead of flashing the empty state.
  if (isLoading && cartItems.length === 0) {
    return (
      <View style={s.screen}>
        <View style={s.header}>
          <Text style={s.headerTitle}>{t('cart.title')}</Text>
        </View>
        <View style={s.emptyScreen}>
          <ActivityIndicator size="large" color="#9b1917" />
        </View>
      </View>
    );
  }

  if (cartItems.length === 0) {
    return (
      <View style={s.screen}>
        <View style={s.header}>
          <Text style={s.headerTitle}>{t('cart.title')}</Text>
          <View style={s.headerBadge}>
            <Text style={s.headerBadgeText}>{t('cart.item', { count: 0 })}</Text>
          </View>
        </View>
        <View style={s.emptyScreen}>
          <View style={s.emptyIconWrap}>
            <Ionicons name="cart-outline" size={scale(64)} color="#ddd" />
          </View>
          <Text style={s.emptyTitle}>{t('cart.emptyTitle')}</Text>
          <Text style={s.emptySubtitle}>{t('cart.emptySubtitle')}</Text>
          <TouchableOpacity
            style={s.shopBtn}
            activeOpacity={0.85}
            onPress={() => router.push('/home')}
          >
            <Ionicons name="storefront-outline" size={scale(18)} color="#9b1917" />
            <Text style={s.shopBtnText}>{t('cart.startShopping')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={s.screen}>
      <View style={s.header}>
        <Text style={s.headerTitle}>{t('cart.title')}</Text>
        <View style={s.headerBadge}>
          <Text style={s.headerBadgeText}>
            {t('cart.item', { count: itemCount })}
          </Text>
        </View>
      </View>

      <ScrollView
        style={s.scrollArea}
        contentContainerStyle={s.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <FreeShippingBar subtotal={subtotal} />

        {cartItems.map((item, index) => (
          <CartLineItem
            key={
              item.lineId ?? `${item.productId}-${item.size}-${item.color}-${index}`
            }
            item={item}
            stockMsg={stockIssueMessage(item)}
            onRemove={handleRemove}
            onIncrease={handleIncrease}
            onDecrease={handleDecrease}
          />
        ))}

        <CartUpsells
          items={recommendations}
          addingId={addingId}
          onAdd={handleQuickAdd}
          onOpen={(id) =>
            router.push({ pathname: '/product/[id]', params: { id } })
          }
        />

        <View style={s.summaryCard}>
          <Text style={s.summaryTitle}>{t('cart.orderSummary')}</Text>

          <View style={s.summaryRow}>
            <Text style={s.summaryLabel}>
              {t('cart.subtotal', { count: itemCount })}
            </Text>
            <Text style={s.summaryValue}>{subtotal.toFixed(2)} TND</Text>
          </View>

          <View style={s.summaryRow}>
            <Text style={s.summaryLabel}>{t('cart.shipping')}</Text>
            {shippingFee > 0 ? (
              <Text style={s.summaryValue}>{shippingFee.toFixed(2)} TND</Text>
            ) : (
              <Text style={[s.summaryValue, s.freeLabel]}>{t('cart.free')}</Text>
            )}
          </View>

          {discount > 0 && (
            <View style={s.summaryRow}>
              <Text style={[s.summaryLabel, s.discountLabel]}>
                {t('cart.promoDiscount')}
              </Text>
              <Text style={[s.summaryValue, s.discountValue]}>
                -{discount.toFixed(2)} TND
              </Text>
            </View>
          )}

          <View style={s.summaryDivider} />

          <View style={s.summaryRow}>
            <Text style={s.totalLabel}>{t('cart.total')}</Text>
            <Text style={s.totalValue}>{total.toFixed(2)} TND</Text>
          </View>
        </View>

        <View style={s.scrollBottomSpacer} />
      </ScrollView>

      {hasStockIssue && (
        <View style={s.stockBanner}>
          <Ionicons name="alert-circle" size={scale(15)} color="#c0392b" />
          <Text style={s.stockBannerText}>{t('cart.stockBanner')}</Text>
        </View>
      )}

      <CartTrustBadges />

      <View style={s.checkoutBar}>
        <TouchableOpacity
          style={[s.checkoutBtn, s.checkoutBtnFull, hasStockIssue && s.checkoutDisabled]}
          activeOpacity={0.85}
          disabled={hasStockIssue}
          onPress={() => router.push('/checkout')}
        >
          <Ionicons name="lock-closed" size={scale(16)} color="#9b1917" />
          <Text style={s.checkoutBtnText}>{t('cart.secureCheckout')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
