import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Animated,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { scale } from '@/shared/utils/responsive';
import { useCart } from '@/features/cart/context/CartContext';
import { useCheckout } from '@/features/order/hooks/useOrders';
import { useAddresses } from '@/features/profile/hooks/useAddresses';
import { useRedeemedCoupons } from '@/features/loyalty/store/redeemedCoupons';
import type { Address } from '@/features/profile/types';
import { ApiError } from '@/features/auth/api/client';
import { showAlert } from '@/shared/components/ConfirmDialog';
import { showToast } from '@/shared/components/Toast';
import type { BillingInfo, PaymentMethod, ShippingInfo } from '../checkout.types';
import { CheckoutStepIndicator } from '../components/CheckoutStepIndicator';
import { ShippingStep } from '../components/ShippingStep';
import { PaymentStep } from '../components/PaymentStep';
import { ReviewStep } from '../components/ReviewStep';
import { checkoutStyles as s } from './checkoutScreen.styles';

const EMPTY_ADDRESS: ShippingInfo = {
  fullName: '',
  phone: '',
  address: '',
  city: '',
  postalCode: '',
};

export default function CheckoutScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const STEPS = [
    t('checkout.stepShipping'),
    t('checkout.stepPayment'),
    t('checkout.stepReview'),
  ];
  const NEXT_LABELS = [
    t('checkout.continueToPayment'),
    t('checkout.reviewOrder'),
    t('checkout.placeOrder'),
  ];
  const {
    cartItems,
    appliedCoupon,
    subtotal,
    shippingFee,
    discount,
    total,
    itemCount,
    applyCoupon,
    removeCoupon,
  } = useCart();
  const checkoutMutation = useCheckout();
  const { data: savedAddresses = [] } = useAddresses();
  const removeLocalCoupon = useRedeemedCoupons((st) => st.remove);

  const [step, setStep] = useState(0);
  const [couponInput, setCouponInput] = useState('');
  const progressAnim = useRef(new Animated.Value(0)).current;

  const [shipping, setShipping] = useState<ShippingInfo>(EMPTY_ADDRESS);
  // Which saved address is selected (null = entering a new one manually).
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  // Prefill from the default saved address once, on first load.
  const prefilledRef = useRef(false);

  const [differentBilling, setDifferentBilling] = useState(false);
  const [billing, setBilling] = useState<BillingInfo>(EMPTY_ADDRESS);

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const hasCustomItems = cartItems.some((i) => i.isCustom);
  const [customConsent, setCustomConsent] = useState(false);

  // Custom items must be paid by card (COD disabled).
  useEffect(() => {
    if (hasCustomItems && paymentMethod === 'cod') setPaymentMethod('card');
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
    const def = savedAddresses.find((a) => a.isDefault) ?? savedAddresses[0];
    if (def) {
      applyAddress(def);
      prefilledRef.current = true;
    }
  }, [savedAddresses]);

  const startNewAddress = () => {
    setSelectedAddressId(null);
    setShipping(EMPTY_ADDRESS);
  };

  const animateProgress = (toStep: number) => {
    Animated.timing(progressAnim, {
      toValue: toStep,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const goToStep = (next: number) => {
    setStep(next);
    animateProgress(next);
  };

  const goNext = () => {
    if (step === 0 && !validateShipping()) return;
    if (step === 2) {
      if (hasCustomItems && !customConsent) {
        showAlert({
          title: t('checkout.confirmRequired'),
          message: t('checkout.confirmRequiredMsg'),
          tone: 'warning',
        });
        return;
      }
      handlePlaceOrder();
      return;
    }
    goToStep(step + 1);
  };

  const goBack = () => {
    if (step === 0) {
      router.back();
      return;
    }
    goToStep(step - 1);
  };

  const validateShipping = (): boolean => {
    const { fullName, phone, address, city, postalCode } = shipping;
    if (
      !fullName.trim() ||
      !phone.trim() ||
      !address.trim() ||
      !city.trim() ||
      !postalCode.trim()
    ) {
      showAlert({
        title: t('checkout.missingInfo'),
        message: t('checkout.missingShipping'),
        tone: 'warning',
      });
      return false;
    }
    if (phone.trim().length < 8) {
      showAlert({
        title: t('checkout.invalidPhone'),
        message: t('checkout.invalidPhoneMsg'),
        tone: 'warning',
      });
      return false;
    }
    if (differentBilling) {
      const b = billing;
      if (
        !b.fullName.trim() ||
        !b.phone.trim() ||
        !b.address.trim() ||
        !b.city.trim() ||
        !b.postalCode.trim()
      ) {
        showAlert({
          title: t('checkout.missingInfo'),
          message: t('checkout.missingBilling'),
          tone: 'warning',
        });
        return false;
      }
    }
    return true;
  };

  const handleApplyCoupon = async () => {
    const code = couponInput.trim();
    if (!code) {
      showAlert({
        title: t('checkout.couponEmpty'),
        message: t('checkout.couponEmptyMsg'),
        tone: 'warning',
      });
      return;
    }
    const result = await applyCoupon(code);
    if (result.ok) {
      setCouponInput('');
      showToast({
        kind: 'success',
        title: t('checkout.couponApplied', { code: code.toUpperCase() }),
      });
    } else {
      // Dead/expired code — drop it from the locally-cached redeemed list.
      removeLocalCoupon(code);
      showAlert({
        title: t('checkout.couponInvalid'),
        message: result.message ?? t('checkout.couponInvalidMsg'),
        tone: 'warning',
      });
    }
  };

  const handlePlaceOrder = async () => {
    // Backend DTO uses { street, city, state, postcode }. The UI has one
    // locality field, so we duplicate `city` into `state`.
    const city = shipping.city.trim();
    const shippingAddress = {
      fullName: shipping.fullName.trim(),
      phone: shipping.phone.trim(),
      street: shipping.address.trim(),
      city,
      state: city,
      postcode: shipping.postalCode.trim(),
    };

    const billingCity = billing.city.trim();
    const billingAddress = differentBilling
      ? {
          fullName: billing.fullName.trim(),
          phone: billing.phone.trim(),
          street: billing.address.trim(),
          city: billingCity,
          state: billingCity,
          postcode: billing.postalCode.trim(),
        }
      : undefined;

    try {
      await checkoutMutation.mutateAsync({
        shippingAddress,
        billingAddress,
        paymentMethod,
      });
      await showAlert({
        title: t('checkout.orderPlaced'),
        message: t('checkout.orderPlacedMsg'),
        tone: 'success',
      });
      router.replace('/(tabs)/home');
    } catch (err) {
      const msg =
        err instanceof ApiError ? err.message : t('checkout.orderFailedMsg');
      showAlert({
        title: t('checkout.orderFailed'),
        message: msg,
        tone: 'warning',
      });
    }
  };

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1, 2],
    outputRange: ['16%', '50%', '100%'],
  });

  return (
    <KeyboardAvoidingView style={s.screen} behavior="padding">
      <View style={s.header}>
        <TouchableOpacity
          onPress={goBack}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="arrow-back" size={scale(22)} color="#fff" />
        </TouchableOpacity>
        <Text style={s.headerTitle}>{t('checkout.title')}</Text>
        <View style={{ width: scale(22) }} />
      </View>

      <CheckoutStepIndicator steps={STEPS} step={step} progressWidth={progressWidth} />

      <ScrollView
        style={s.scrollArea}
        contentContainerStyle={s.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {step === 0 && (
          <ShippingStep
            shipping={shipping}
            setShipping={setShipping}
            billing={billing}
            setBilling={setBilling}
            differentBilling={differentBilling}
            setDifferentBilling={setDifferentBilling}
            savedAddresses={savedAddresses}
            selectedAddressId={selectedAddressId}
            onSelectAddress={applyAddress}
            onNewAddress={startNewAddress}
          />
        )}
        {step === 1 && (
          <PaymentStep
            paymentMethod={paymentMethod}
            setPaymentMethod={setPaymentMethod}
            hasCustomItems={hasCustomItems}
          />
        )}
        {step === 2 && (
          <ReviewStep
            cartItems={cartItems}
            itemCount={itemCount}
            subtotal={subtotal}
            shippingFee={shippingFee}
            discount={discount}
            total={total}
            appliedCoupon={appliedCoupon}
            shipping={shipping}
            billing={billing}
            differentBilling={differentBilling}
            paymentMethod={paymentMethod}
            hasCustomItems={hasCustomItems}
            customConsent={customConsent}
            setCustomConsent={setCustomConsent}
            couponInput={couponInput}
            setCouponInput={setCouponInput}
            onApplyCoupon={handleApplyCoupon}
            onRemoveCoupon={removeCoupon}
            onEditShipping={() => goToStep(0)}
            onEditPayment={() => goToStep(1)}
          />
        )}
        <View style={s.scrollBottomSpacer} />
      </ScrollView>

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
          {step === 2 && (
            <Ionicons
              name="lock-closed"
              size={scale(16)}
              color="#f9b418"
              style={{ marginRight: scale(6) }}
            />
          )}
          <Text style={[s.nextBtnText, step === 2 && s.placeOrderBtnText]}>
            {checkoutMutation.isPending && step === 2
              ? t('checkout.placing')
              : NEXT_LABELS[step]}
          </Text>
          {step < 2 && (
            <Ionicons
              name="arrow-forward"
              size={scale(16)}
              color="#1a1a1a"
              style={{ marginLeft: scale(6) }}
            />
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
