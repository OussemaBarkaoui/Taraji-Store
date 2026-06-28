import { Ionicons } from "@expo/vector-icons";
import { Dispatch, SetStateAction } from "react";
import { useTranslation } from "react-i18next";
import { Image, Text, TextInput, TouchableOpacity, View } from "react-native";
import { scale } from "@/shared/utils/responsive";
import type { AppliedCoupon, CartLine } from "@/features/cart/context/CartContext";
import type { BillingInfo, PaymentMethod, ShippingInfo } from "../checkout.types";
import { checkoutStyles as s } from "../screen/checkoutScreen.styles";

type Props = {
  cartItems: CartLine[];
  itemCount: number;
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  appliedCoupon: AppliedCoupon | null;
  shipping: ShippingInfo;
  billing: BillingInfo;
  differentBilling: boolean;
  paymentMethod: PaymentMethod;
  hasCustomItems: boolean;
  customConsent: boolean;
  setCustomConsent: Dispatch<SetStateAction<boolean>>;
  couponInput: string;
  setCouponInput: (v: string) => void;
  onApplyCoupon: () => void;
  onRemoveCoupon: () => void;
  onEditShipping: () => void;
  onEditPayment: () => void;
};

/** Step 3 — order review: addresses, payment, items, coupon, price summary. */
export function ReviewStep({
  cartItems,
  itemCount,
  subtotal,
  shippingFee,
  discount,
  total,
  appliedCoupon,
  shipping,
  billing,
  differentBilling,
  paymentMethod,
  hasCustomItems,
  customConsent,
  setCustomConsent,
  couponInput,
  setCouponInput,
  onApplyCoupon,
  onRemoveCoupon,
  onEditShipping,
  onEditPayment,
}: Props) {
  const { t } = useTranslation();
  return (
    <View style={s.section}>
      <Text style={s.sectionTitle}>{t("checkout.orderReview")}</Text>
      <Text style={s.sectionSubtitle}>{t("checkout.orderReviewSub")}</Text>

      {hasCustomItems && (
        <View style={s.customWarning}>
          <Ionicons name="warning" size={scale(20)} color="#e65100" />
          <View style={{ flex: 1 }}>
            <Text style={s.customWarningTitle}>
              {t("checkout.customWarningTitle")}
            </Text>
            <Text style={s.customWarningText}>
              {t("checkout.customWarningText")}
            </Text>
          </View>
        </View>
      )}

      <View style={s.reviewCard}>
        <View style={s.reviewCardHeader}>
          <Ionicons name="location" size={scale(16)} color="#f9b418" />
          <Text style={s.reviewCardTitle}>{t("checkout.shipping")}</Text>
          <TouchableOpacity onPress={onEditShipping}>
            <Text style={s.editLink}>{t("checkout.edit")}</Text>
          </TouchableOpacity>
        </View>
        <Text style={s.reviewText}>{shipping.fullName}</Text>
        <Text style={s.reviewText}>{shipping.address}</Text>
        <Text style={s.reviewText}>
          {shipping.city}
          {shipping.postalCode ? `, ${shipping.postalCode}` : ""}
        </Text>
        <Text style={s.reviewText}>{shipping.phone}</Text>
      </View>

      {differentBilling && (
        <View style={s.reviewCard}>
          <View style={s.reviewCardHeader}>
            <Ionicons name="receipt" size={scale(16)} color="#f9b418" />
            <Text style={s.reviewCardTitle}>{t("checkout.billingAddress")}</Text>
            <TouchableOpacity onPress={onEditShipping}>
              <Text style={s.editLink}>{t("checkout.edit")}</Text>
            </TouchableOpacity>
          </View>
          <Text style={s.reviewText}>{billing.fullName}</Text>
          <Text style={s.reviewText}>{billing.address}</Text>
          <Text style={s.reviewText}>
            {billing.city}
            {billing.postalCode ? `, ${billing.postalCode}` : ""}
          </Text>
          <Text style={s.reviewText}>{billing.phone}</Text>
        </View>
      )}

      <View style={s.reviewCard}>
        <View style={s.reviewCardHeader}>
          <Ionicons name="card" size={scale(16)} color="#f9b418" />
          <Text style={s.reviewCardTitle}>{t("checkout.payment")}</Text>
          <TouchableOpacity onPress={onEditPayment}>
            <Text style={s.editLink}>{t("checkout.edit")}</Text>
          </TouchableOpacity>
        </View>
        <Text style={s.reviewText}>
          {paymentMethod === "cod"
            ? t("checkout.cod")
            : t("checkout.cardArranged")}
        </Text>
      </View>

      <View style={s.reviewCard}>
        <View style={s.reviewCardHeader}>
          <Ionicons name="bag" size={scale(16)} color="#f9b418" />
          <Text style={s.reviewCardTitle}>
            {t("checkout.items", { count: itemCount })}
          </Text>
        </View>
        {cartItems.map((item) => {
          const unitPrice = item.product.price + item.customizationFee;
          const customLabel =
            item.customization &&
            [
              item.customization.playerName,
              item.customization.playerNumber
                ? `#${item.customization.playerNumber}`
                : "",
            ]
              .filter(Boolean)
              .join(" ");
          return (
            <View key={item.lineId} style={s.reviewItem}>
              <Image
                source={{ uri: item.product.thumbnail }}
                style={s.reviewItemImage}
              />
              <View style={s.reviewItemInfo}>
                <Text style={s.reviewItemTitle} numberOfLines={1}>
                  {item.product.title}
                </Text>
                <Text style={s.reviewItemMeta}>
                  {item.isCustom && customLabel
                    ? `${customLabel} · ${item.size} · Qty: ${item.quantity}`
                    : `${item.color} · ${item.size} · Qty: ${item.quantity}`}
                </Text>
                {item.isCustom && (
                  <Text style={s.reviewItemNonRefundable}>
                    {t("checkout.customizedNonRefundable")}
                  </Text>
                )}
              </View>
              <Text style={s.reviewItemPrice}>
                {(unitPrice * item.quantity).toFixed(2)}
              </Text>
            </View>
          );
        })}
      </View>

      {hasCustomItems && (
        <TouchableOpacity
          style={[s.consentRow, customConsent && s.consentRowActive]}
          onPress={() => setCustomConsent((v) => !v)}
          activeOpacity={0.7}
        >
          <View style={[s.checkbox, customConsent && s.checkboxActive]}>
            {customConsent && (
              <Ionicons name="checkmark" size={scale(14)} color="#fff" />
            )}
          </View>
          <Text style={s.consentText}>{t("checkout.consent")}</Text>
        </TouchableOpacity>
      )}

      {appliedCoupon ? (
        <View style={s.couponChip}>
          <Ionicons name="pricetag" size={scale(18)} color="#2e7d32" />
          <View style={s.couponChipTextWrap}>
            <Text style={s.couponChipTitle}>
              {t("checkout.applied", { code: appliedCoupon.code })}
            </Text>
            <Text style={s.couponChipSub}>
              {t("checkout.youSave", {
                amount: appliedCoupon.discountAmount.toFixed(2),
              })}
            </Text>
          </View>
          <TouchableOpacity onPress={onRemoveCoupon}>
            <Ionicons name="close-circle" size={scale(20)} color="#aaa" />
          </TouchableOpacity>
        </View>
      ) : (
        <View style={s.couponInputRow}>
          <TextInput
            style={s.couponInput}
            placeholder={t("checkout.enterCoupon")}
            placeholderTextColor="#999"
            value={couponInput}
            onChangeText={setCouponInput}
            autoCapitalize="characters"
            autoCorrect={false}
          />
          <TouchableOpacity
            style={s.couponApplyBtn}
            onPress={onApplyCoupon}
            activeOpacity={0.85}
          >
            <Text style={s.couponApplyBtnText}>{t("checkout.apply")}</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={s.priceSummary}>
        <View style={s.priceRow}>
          <Text style={s.priceLabel}>{t("checkout.subtotal")}</Text>
          <Text style={s.priceValue}>{subtotal.toFixed(2)} TND</Text>
        </View>
        <View style={s.priceRow}>
          <Text style={s.priceLabel}>{t("checkout.shipping")}</Text>
          <Text style={s.priceValue}>{shippingFee.toFixed(2)} TND</Text>
        </View>
        {discount > 0 && (
          <View style={s.priceRow}>
            <Text style={[s.priceLabel, s.discountLabel]}>
              {t("checkout.discount", { code: appliedCoupon?.code })}
            </Text>
            <Text style={[s.priceValue, s.discountValue]}>
              -{discount.toFixed(2)} TND
            </Text>
          </View>
        )}
        <View style={s.priceDivider} />
        <View style={s.priceRow}>
          <Text style={s.totalLabel}>{t("checkout.total")}</Text>
          <Text style={s.totalValue}>{total.toFixed(2)} TND</Text>
        </View>
      </View>
    </View>
  );
}
