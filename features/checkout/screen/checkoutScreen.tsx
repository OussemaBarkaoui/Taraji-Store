import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { scale } from '@/shared/utils/responsive';
import { useCart } from '@/features/cart/context/CartContext';
import { useCheckout } from '@/features/order/hooks/useOrders';
import { useAddresses } from '@/features/profile/hooks/useAddresses';
import type { Address } from '@/features/profile/types';
import { ApiError } from '@/features/auth/api/client';
import { showAlert } from '@/shared/components/ConfirmDialog';
import { checkoutStyles as s } from './checkoutScreen.styles';

const STEPS = ['Shipping', 'Payment', 'Review'];

type ShippingInfo = {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
};

type BillingInfo = {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
};

type PaymentMethod = 'cod' | 'card';

type CardInfo = {
  number: string;
  holder: string;
  expiry: string;
  cvv: string;
};

export default function CheckoutScreen() {
  const router = useRouter();
  const {
    cartItems,
    appliedCoupon,
    subtotal,
    shippingFee,
    discount,
    total,
    itemCount,
  } = useCart();
  const checkoutMutation = useCheckout();
  const { data: savedAddresses = [] } = useAddresses();
  const [step, setStep] = useState(0);
  const progressAnim = useRef(new Animated.Value(0)).current;

  const [shipping, setShipping] = useState<ShippingInfo>({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
  });
  // Which saved address is selected (null = entering a new one manually).
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    null,
  );
  // Prefill from the default saved address once, on first load — but never
  // clobber anything the user has already typed.
  const prefilledRef = useRef(false);

  const [differentBilling, setDifferentBilling] = useState(false);
  const [billing, setBilling] = useState<BillingInfo>({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
  });

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  // Note: the hasCustomItems -> force card effect is applied inline below.
  const [cardInfo, setCardInfo] = useState<CardInfo>({
    number: '',
    holder: '',
    expiry: '',
    cvv: '',
  });

  // Cart totals now come pre-computed from the server (`useCart`).
  const hasCustomItems = cartItems.some((i) => i.isCustom);
  const [customConsent, setCustomConsent] = useState(false);

  useEffect(() => {
    if (hasCustomItems && paymentMethod === 'cod') {
      setPaymentMethod('card');
    }
  }, [hasCustomItems, paymentMethod]);

  const applyAddress = (a: Address) => {
    setSelectedAddressId(a._id);
    setShipping({
      fullName: a.fullName,
      phone: a.phone,
      address: a.street,
      city: a.city,
      postalCode: a.postcode,
    });
  };

  // Auto-select the default saved address on first load.
  useEffect(() => {
    if (prefilledRef.current || savedAddresses.length === 0) return;
    const def =
      savedAddresses.find((a) => a.isDefault) ?? savedAddresses[0];
    if (def) {
      applyAddress(def);
      prefilledRef.current = true;
    }
  }, [savedAddresses]);

  const startNewAddress = () => {
    setSelectedAddressId(null);
    setShipping({
      fullName: '',
      phone: '',
      address: '',
      city: '',
      postalCode: '',
    });
  };

  const animateProgress = (toStep: number) => {
    Animated.timing(progressAnim, {
      toValue: toStep,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const goNext = () => {
    if (step === 0 && !validateShipping()) return;
    if (step === 1 && !validatePayment()) return;
    if (step === 2) {
      if (hasCustomItems && !customConsent) {
        showAlert({
          title: 'Confirmation Required',
          message:
            'Please confirm you understand that customized items are non-refundable.',
          tone: 'warning',
        });
        return;
      }
      handlePlaceOrder();
      return;
    }
    const next = step + 1;
    setStep(next);
    animateProgress(next);
  };

  const goBack = () => {
    if (step === 0) {
      router.back();
      return;
    }
    const prev = step - 1;
    setStep(prev);
    animateProgress(prev);
  };

  const validateShipping = (): boolean => {
    const { fullName, phone, address, city, postalCode } = shipping;
    // Backend requires fullName, phone, street, state, postcode — all
    // non-empty strings.
    if (
      !fullName.trim() ||
      !phone.trim() ||
      !address.trim() ||
      !city.trim() ||
      !postalCode.trim()
    ) {
      showAlert({
        title: 'Missing Info',
        message: 'Please fill in all required shipping fields.',
        tone: 'warning',
      });
      return false;
    }
    if (phone.trim().length < 8) {
      showAlert({
        title: 'Invalid Phone',
        message: 'Please enter a valid phone number.',
        tone: 'warning',
      });
      return false;
    }
    if (differentBilling) {
      const { fullName: bName, phone: bPhone, address: bAddr, city: bCity } = billing;
      if (!bName.trim() || !bPhone.trim() || !bAddr.trim() || !bCity.trim()) {
        showAlert({
          title: 'Missing Info',
          message: 'Please fill in all required billing fields.',
          tone: 'warning',
        });
        return false;
      }
    }
    return true;
  };

  const validatePayment = (): boolean => {
    if (paymentMethod === 'cod') return true;
    const { number, holder, expiry, cvv } = cardInfo;
    if (!number.trim() || !holder.trim() || !expiry.trim() || !cvv.trim()) {
      showAlert({
        title: 'Missing Info',
        message: 'Please fill in all card details.',
        tone: 'warning',
      });
      return false;
    }
    return true;
  };

  const handlePlaceOrder = async () => {
    // Card details are collected but not transmitted — payment is recorded
    // as "card" server-side and will plug into a real payment processor in
    // a follow-up. COD orders go through the same endpoint with the COD
    // method.
    // Backend DTO uses { street, city, state, postcode }. The mobile UI
    // only has one locality field, so we duplicate `city` into `state`
    // until either the backend drops the `state` requirement or the UI
    // grows a state input.
    const city = shipping.city.trim();
    const shippingAddress = {
      fullName: shipping.fullName.trim(),
      phone: shipping.phone.trim(),
      street: shipping.address.trim(),
      city,
      state: city,
      postcode: shipping.postalCode.trim(),
    };

    try {
      await checkoutMutation.mutateAsync({
        shippingAddress,
        paymentMethod,
      });

      await showAlert({
        title: 'Order Placed!',
        message:
          'Your order has been placed successfully. You will receive a confirmation shortly.',
        tone: 'success',
      });
      router.replace('/(tabs)/home');
    } catch (err) {
      // The backend may reject if the coupon went invalid between apply and
      // checkout, or if a product became unavailable. Show the server's
      // message so the user can act on it.
      const msg =
        err instanceof ApiError
          ? err.message
          : 'Something went wrong placing your order. Please try again.';
      showAlert({
        title: 'Could not place order',
        message: msg,
        tone: 'warning',
      });
    }
  };

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1, 2],
    outputRange: ['16%', '50%', '100%'],
  });

  // ── Step indicator ──
  const renderStepIndicator = () => (
    <View style={s.stepIndicator}>
      {STEPS.map((label, i) => {
        const done = i < step;
        const active = i === step;
        return (
          <View key={label} style={s.stepItem}>
            <View style={[s.stepCircle, active && s.stepCircleActive, done && s.stepCircleDone]}>
              {done ? (
                <Ionicons name="checkmark" size={scale(14)} color="#fff" />
              ) : (
                <Text style={[s.stepNum, active && s.stepNumActive]}>{i + 1}</Text>
              )}
            </View>
            <Text style={[s.stepLabel, active && s.stepLabelActive, done && s.stepLabelDone]}>
              {label}
            </Text>
          </View>
        );
      })}
      {/* progress bar underneath */}
      <View style={s.progressTrack}>
        <Animated.View style={[s.progressFill, { width: progressWidth }]} />
      </View>
    </View>
  );

  // ── Step 1: Shipping ──
  const renderShipping = () => (
    <View style={s.section}>
      <Text style={s.sectionTitle}>Shipping Address</Text>
      <Text style={s.sectionSubtitle}>Where should we deliver your order?</Text>

      {savedAddresses.length > 0 && (
        <View style={s.savedWrap}>
          <Text style={s.savedTitle}>Saved addresses</Text>
          {savedAddresses.map((a) => {
            const active = selectedAddressId === a._id;
            return (
              <TouchableOpacity
                key={a._id}
                style={[s.savedCard, active && s.savedCardActive]}
                activeOpacity={0.7}
                onPress={() => applyAddress(a)}
              >
                <View
                  style={[s.radioOuter, active && s.radioOuterActive]}
                >
                  {active && <View style={s.radioInner} />}
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={s.savedLabel}>
                    {a.label || 'Address'}
                    {a.isDefault ? '  ·  Default' : ''}
                  </Text>
                  <Text style={s.savedLine} numberOfLines={1}>
                    {a.fullName} · {a.phone}
                  </Text>
                  <Text style={s.savedLine} numberOfLines={1}>
                    {a.street}, {a.city} {a.postcode}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}

          <TouchableOpacity
            style={[
              s.savedCard,
              selectedAddressId === null && s.savedCardActive,
            ]}
            activeOpacity={0.7}
            onPress={startNewAddress}
          >
            <View
              style={[
                s.radioOuter,
                selectedAddressId === null && s.radioOuterActive,
              ]}
            >
              {selectedAddressId === null && <View style={s.radioInner} />}
            </View>
            <Ionicons
              name="add-circle-outline"
              size={scale(18)}
              color="#999"
              style={{ marginRight: scale(8) }}
            />
            <Text style={s.savedLabel}>Use a new address</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={s.inputGroup}>
        <View style={s.inputIcon}>
          <Ionicons name="person-outline" size={scale(18)} color="#999" />
        </View>
        <TextInput
          style={s.input}
          placeholder="Full Name *"
          placeholderTextColor="#aaa"
          value={shipping.fullName}
          onChangeText={(t) => setShipping((p) => ({ ...p, fullName: t }))}
        />
      </View>

      <View style={s.inputGroup}>
        <View style={s.inputIcon}>
          <Ionicons name="call-outline" size={scale(18)} color="#999" />
        </View>
        <TextInput
          style={s.input}
          placeholder="Phone Number *"
          placeholderTextColor="#aaa"
          keyboardType="phone-pad"
          value={shipping.phone}
          onChangeText={(t) => setShipping((p) => ({ ...p, phone: t }))}
        />
      </View>

      <View style={s.inputGroup}>
        <View style={s.inputIcon}>
          <Ionicons name="location-outline" size={scale(18)} color="#999" />
        </View>
        <TextInput
          style={s.input}
          placeholder="Street Address *"
          placeholderTextColor="#aaa"
          value={shipping.address}
          onChangeText={(t) => setShipping((p) => ({ ...p, address: t }))}
        />
      </View>

      <View style={s.rowInputs}>
        <View style={[s.inputGroup, s.halfInput]}>
          <View style={s.inputIcon}>
            <Ionicons name="business-outline" size={scale(18)} color="#999" />
          </View>
          <TextInput
            style={s.input}
            placeholder="City *"
            placeholderTextColor="#aaa"
            value={shipping.city}
            onChangeText={(t) => setShipping((p) => ({ ...p, city: t }))}
          />
        </View>

        <View style={[s.inputGroup, s.halfInput]}>
          <View style={s.inputIcon}>
            <Ionicons name="mail-outline" size={scale(18)} color="#999" />
          </View>
          <TextInput
            style={s.input}
            placeholder="Postal Code"
            placeholderTextColor="#aaa"
            keyboardType="number-pad"
            value={shipping.postalCode}
            onChangeText={(t) => setShipping((p) => ({ ...p, postalCode: t }))}
          />
        </View>
      </View>

      {/* Billing address toggle */}
      <TouchableOpacity
        style={s.billingToggle}
        onPress={() => setDifferentBilling((v) => !v)}
        activeOpacity={0.7}
      >
        <View style={[s.checkbox, differentBilling && s.checkboxActive]}>
          {differentBilling && <Ionicons name="checkmark" size={scale(14)} color="#fff" />}
        </View>
        <Text style={s.billingToggleText}>Use a different billing address</Text>
      </TouchableOpacity>

      {differentBilling && (
        <View style={s.billingSection}>
          <Text style={s.billingSectionLabel}>Billing Address</Text>

          <View style={s.inputGroup}>
            <View style={s.inputIcon}>
              <Ionicons name="person-outline" size={scale(18)} color="#999" />
            </View>
            <TextInput
              style={s.input}
              placeholder="Full Name *"
              placeholderTextColor="#aaa"
              value={billing.fullName}
              onChangeText={(t) => setBilling((p) => ({ ...p, fullName: t }))}
            />
          </View>

          <View style={s.inputGroup}>
            <View style={s.inputIcon}>
              <Ionicons name="call-outline" size={scale(18)} color="#999" />
            </View>
            <TextInput
              style={s.input}
              placeholder="Phone Number *"
              placeholderTextColor="#aaa"
              keyboardType="phone-pad"
              value={billing.phone}
              onChangeText={(t) => setBilling((p) => ({ ...p, phone: t }))}
            />
          </View>

          <View style={s.inputGroup}>
            <View style={s.inputIcon}>
              <Ionicons name="location-outline" size={scale(18)} color="#999" />
            </View>
            <TextInput
              style={s.input}
              placeholder="Street Address *"
              placeholderTextColor="#aaa"
              value={billing.address}
              onChangeText={(t) => setBilling((p) => ({ ...p, address: t }))}
            />
          </View>

          <View style={s.rowInputs}>
            <View style={[s.inputGroup, s.halfInput]}>
              <View style={s.inputIcon}>
                <Ionicons name="business-outline" size={scale(18)} color="#999" />
              </View>
              <TextInput
                style={s.input}
                placeholder="City *"
                placeholderTextColor="#aaa"
                value={billing.city}
                onChangeText={(t) => setBilling((p) => ({ ...p, city: t }))}
              />
            </View>

            <View style={[s.inputGroup, s.halfInput]}>
              <View style={s.inputIcon}>
                <Ionicons name="mail-outline" size={scale(18)} color="#999" />
              </View>
              <TextInput
                style={s.input}
                placeholder="Postal Code"
                placeholderTextColor="#aaa"
                keyboardType="number-pad"
                value={billing.postalCode}
                onChangeText={(t) => setBilling((p) => ({ ...p, postalCode: t }))}
              />
            </View>
          </View>
        </View>
      )}

      <View style={s.deliveryNote}>
        <Ionicons name="time-outline" size={scale(16)} color="#f9b418" />
        <Text style={s.deliveryNoteText}>Estimated delivery: 3-5 business days</Text>
      </View>
    </View>
  );

  // ── Step 2: Payment ──
  const renderPayment = () => (
    <View style={s.section}>
      <Text style={s.sectionTitle}>Payment Method</Text>
      <Text style={s.sectionSubtitle}>Choose how you'd like to pay</Text>

      {hasCustomItems && (
        <View style={s.codDisabledNote}>
          <Ionicons name="information-circle" size={scale(16)} color="#e65100" />
          <Text style={s.codDisabledText}>
            Cash on delivery is unavailable — your cart contains customized items which must be paid by card.
          </Text>
        </View>
      )}

      <TouchableOpacity
        style={[
          s.paymentOption,
          paymentMethod === 'cod' && s.paymentOptionActive,
          hasCustomItems && s.paymentOptionDisabled,
        ]}
        onPress={() => {
          if (hasCustomItems) return;
          setPaymentMethod('cod');
        }}
        activeOpacity={hasCustomItems ? 1 : 0.7}
      >
        <View style={[s.radioOuter, paymentMethod === 'cod' && s.radioOuterActive]}>
          {paymentMethod === 'cod' && <View style={s.radioInner} />}
        </View>
        <View style={s.paymentIconWrap}>
          <Ionicons name="cash-outline" size={scale(22)} color={paymentMethod === 'cod' ? '#f9b418' : '#888'} />
        </View>
        <View style={s.paymentTextWrap}>
          <Text style={[s.paymentLabel, paymentMethod === 'cod' && s.paymentLabelActive]}>
            Cash on Delivery
          </Text>
          <Text style={s.paymentSub}>Pay when you receive your order</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={[s.paymentOption, paymentMethod === 'card' && s.paymentOptionActive]}
        onPress={() => setPaymentMethod('card')}
        activeOpacity={0.7}
      >
        <View style={[s.radioOuter, paymentMethod === 'card' && s.radioOuterActive]}>
          {paymentMethod === 'card' && <View style={s.radioInner} />}
        </View>
        <View style={s.paymentIconWrap}>
          <Ionicons name="card-outline" size={scale(22)} color={paymentMethod === 'card' ? '#f9b418' : '#888'} />
        </View>
        <View style={s.paymentTextWrap}>
          <Text style={[s.paymentLabel, paymentMethod === 'card' && s.paymentLabelActive]}>
            Credit / Debit Card
          </Text>
          <Text style={s.paymentSub}>Visa, Mastercard, etc.</Text>
        </View>
      </TouchableOpacity>

      {paymentMethod === 'card' && (
        <View style={s.cardForm}>
          <View style={s.inputGroup}>
            <View style={s.inputIcon}>
              <Ionicons name="card-outline" size={scale(18)} color="#999" />
            </View>
            <TextInput
              style={s.input}
              placeholder="Card Number"
              placeholderTextColor="#aaa"
              keyboardType="number-pad"
              maxLength={19}
              value={cardInfo.number}
              onChangeText={(t) => setCardInfo((p) => ({ ...p, number: t }))}
            />
          </View>

          <View style={s.inputGroup}>
            <View style={s.inputIcon}>
              <Ionicons name="person-outline" size={scale(18)} color="#999" />
            </View>
            <TextInput
              style={s.input}
              placeholder="Card Holder Name"
              placeholderTextColor="#aaa"
              value={cardInfo.holder}
              onChangeText={(t) => setCardInfo((p) => ({ ...p, holder: t }))}
            />
          </View>

          <View style={s.rowInputs}>
            <View style={[s.inputGroup, s.halfInput]}>
              <TextInput
                style={[s.input, { paddingLeft: scale(14) }]}
                placeholder="MM/YY"
                placeholderTextColor="#aaa"
                keyboardType="number-pad"
                maxLength={5}
                value={cardInfo.expiry}
                onChangeText={(t) => setCardInfo((p) => ({ ...p, expiry: t }))}
              />
            </View>
            <View style={[s.inputGroup, s.halfInput]}>
              <TextInput
                style={[s.input, { paddingLeft: scale(14) }]}
                placeholder="CVV"
                placeholderTextColor="#aaa"
                keyboardType="number-pad"
                maxLength={4}
                secureTextEntry
                value={cardInfo.cvv}
                onChangeText={(t) => setCardInfo((p) => ({ ...p, cvv: t }))}
              />
            </View>
          </View>
        </View>
      )}

      <View style={s.secureNote}>
        <Ionicons name="lock-closed-outline" size={scale(14)} color="#2e7d32" />
        <Text style={s.secureNoteText}>Your payment information is secure and encrypted</Text>
      </View>
    </View>
  );

  // ── Step 3: Review ──
  const renderReview = () => (
    <View style={s.section}>
      <Text style={s.sectionTitle}>Order Review</Text>
      <Text style={s.sectionSubtitle}>Please confirm your order details</Text>

      {hasCustomItems && (
        <View style={s.customWarning}>
          <Ionicons name="warning" size={scale(20)} color="#e65100" />
          <View style={{ flex: 1 }}>
            <Text style={s.customWarningTitle}>Non-refundable custom items</Text>
            <Text style={s.customWarningText}>
              Your order contains customized products. These are made-to-order and cannot be returned, cancelled, or refunded.
            </Text>
          </View>
        </View>
      )}

      {/* Shipping summary */}
      <View style={s.reviewCard}>
        <View style={s.reviewCardHeader}>
          <Ionicons name="location" size={scale(16)} color="#f9b418" />
          <Text style={s.reviewCardTitle}>Shipping</Text>
          <TouchableOpacity onPress={() => { setStep(0); animateProgress(0); }}>
            <Text style={s.editLink}>Edit</Text>
          </TouchableOpacity>
        </View>
        <Text style={s.reviewText}>{shipping.fullName}</Text>
        <Text style={s.reviewText}>{shipping.address}</Text>
        <Text style={s.reviewText}>
          {shipping.city}{shipping.postalCode ? `, ${shipping.postalCode}` : ''}
        </Text>
        <Text style={s.reviewText}>{shipping.phone}</Text>
      </View>

      {/* Billing summary (only if different) */}
      {differentBilling && (
        <View style={s.reviewCard}>
          <View style={s.reviewCardHeader}>
            <Ionicons name="receipt" size={scale(16)} color="#f9b418" />
            <Text style={s.reviewCardTitle}>Billing Address</Text>
            <TouchableOpacity onPress={() => { setStep(0); animateProgress(0); }}>
              <Text style={s.editLink}>Edit</Text>
            </TouchableOpacity>
          </View>
          <Text style={s.reviewText}>{billing.fullName}</Text>
          <Text style={s.reviewText}>{billing.address}</Text>
          <Text style={s.reviewText}>
            {billing.city}{billing.postalCode ? `, ${billing.postalCode}` : ''}
          </Text>
          <Text style={s.reviewText}>{billing.phone}</Text>
        </View>
      )}

      {/* Payment summary */}
      <View style={s.reviewCard}>
        <View style={s.reviewCardHeader}>
          <Ionicons name="card" size={scale(16)} color="#f9b418" />
          <Text style={s.reviewCardTitle}>Payment</Text>
          <TouchableOpacity onPress={() => { setStep(1); animateProgress(1); }}>
            <Text style={s.editLink}>Edit</Text>
          </TouchableOpacity>
        </View>
        <Text style={s.reviewText}>
          {paymentMethod === 'cod'
            ? 'Cash on Delivery'
            : `Card ending in ${cardInfo.number.slice(-4)}`}
        </Text>
      </View>

      {/* Items */}
      <View style={s.reviewCard}>
        <View style={s.reviewCardHeader}>
          <Ionicons name="bag" size={scale(16)} color="#f9b418" />
          <Text style={s.reviewCardTitle}>Items ({itemCount})</Text>
        </View>
        {cartItems.map((item) => {
          const unitPrice = item.product.price + item.customizationFee;
          const customLabel =
            item.customization &&
            [
              item.customization.playerName,
              item.customization.playerNumber ? `#${item.customization.playerNumber}` : '',
            ]
              .filter(Boolean)
              .join(' ');
          return (
            <View key={item.lineId} style={s.reviewItem}>
              <Image source={{ uri: item.product.thumbnail }} style={s.reviewItemImage} />
              <View style={s.reviewItemInfo}>
                <Text style={s.reviewItemTitle} numberOfLines={1}>{item.product.title}</Text>
                <Text style={s.reviewItemMeta}>
                  {item.isCustom && customLabel
                    ? `${customLabel} · ${item.size} · Qty: ${item.quantity}`
                    : `${item.color} · ${item.size} · Qty: ${item.quantity}`}
                </Text>
                {item.isCustom && (
                  <Text style={s.reviewItemNonRefundable}>Customized · Non-refundable</Text>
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
            {customConsent && <Ionicons name="checkmark" size={scale(14)} color="#fff" />}
          </View>
          <Text style={s.consentText}>
            I understand that customized items are made-to-order and cannot be returned or refunded.
          </Text>
        </TouchableOpacity>
      )}

      {/* Price summary */}
      <View style={s.priceSummary}>
        <View style={s.priceRow}>
          <Text style={s.priceLabel}>Subtotal</Text>
          <Text style={s.priceValue}>{subtotal.toFixed(2)} TND</Text>
        </View>
        <View style={s.priceRow}>
          <Text style={s.priceLabel}>Shipping</Text>
          <Text style={s.priceValue}>{shippingFee.toFixed(2)} TND</Text>
        </View>
        {discount > 0 && (
          <View style={s.priceRow}>
            <Text style={[s.priceLabel, s.discountLabel]}>Discount ({appliedCoupon?.code})</Text>
            <Text style={[s.priceValue, s.discountValue]}>-{discount.toFixed(2)} TND</Text>
          </View>
        )}
        <View style={s.priceDivider} />
        <View style={s.priceRow}>
          <Text style={s.totalLabel}>Total</Text>
          <Text style={s.totalValue}>{total.toFixed(2)} TND</Text>
        </View>
      </View>
    </View>
  );

  const stepContent = [renderShipping, renderPayment, renderReview];
  const nextLabels = ['Continue to Payment', 'Review Order', 'Place Order'];

  return (
    <KeyboardAvoidingView
      style={s.screen}
      behavior="padding"
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
    >
      {/* Header */}
      <View style={s.header}>
        <TouchableOpacity onPress={goBack} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Ionicons name="arrow-back" size={scale(22)} color="#fff" />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Checkout</Text>
        <View style={{ width: scale(22) }} />
      </View>

      {renderStepIndicator()}

      <ScrollView
        style={s.scrollArea}
        contentContainerStyle={s.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {stepContent[step]()}
        <View style={s.scrollBottomSpacer} />
      </ScrollView>

      {/* Bottom bar */}
      <View style={s.bottomBar}>
        {step > 0 && (
          <TouchableOpacity style={s.backBtn} onPress={goBack} activeOpacity={0.7}>
            <Ionicons name="arrow-back" size={scale(18)} color="#333" />
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={[s.nextBtn, step === 2 && s.placeOrderBtn]}
          onPress={goNext}
          disabled={checkoutMutation.isPending}
          activeOpacity={0.85}
        >
          {step === 2 && <Ionicons name="lock-closed" size={scale(16)} color="#f9b418" style={{ marginRight: scale(6) }} />}
          <Text style={[s.nextBtnText, step === 2 && s.placeOrderBtnText]}>
            {checkoutMutation.isPending && step === 2 ? 'Placing…' : nextLabels[step]}
          </Text>
          {step < 2 && <Ionicons name="arrow-forward" size={scale(16)} color="#1a1a1a" style={{ marginLeft: scale(6) }} />}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
