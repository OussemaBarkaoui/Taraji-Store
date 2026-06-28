import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { scale } from "@/shared/utils/responsive";
import { useProduct } from "@/features/product/hooks/useProducts";
import { showAlert, showConfirm } from "@/shared/components/ConfirmDialog";
import { customCheckoutStyles as s } from "./customCheckoutScreen.styles";

const SHIPPING_FEE = 7.0;
const CUSTOMIZATION_FEE = 25;
const STEP_KEYS = [
  "customCheckout.stepShipping",
  "customCheckout.stepPayment",
  "customCheckout.stepReview",
];

type ShippingInfo = {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
};

type CardInfo = {
  number: string;
  holder: string;
  expiry: string;
  cvv: string;
};

export default function CustomCheckoutScreen() {
  const { t: tr } = useTranslation();
  const router = useRouter();
  const params = useLocalSearchParams<{
    productId: string;
    playerName?: string;
    playerNumber?: string;
    selectedSize?: string;
  }>();

  const { data: product, isLoading } = useProduct(params.productId);
  const playerName = params.playerName ?? "";
  const playerNumber = params.playerNumber ?? "";
  const selectedSize = params.selectedSize ?? product?.sizes[0] ?? "TU";

  const [step, setStep] = useState(0);
  const progressAnim = useRef(new Animated.Value(0)).current;

  const [shipping, setShipping] = useState<ShippingInfo>({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
  });

  const [cardInfo, setCardInfo] = useState<CardInfo>({
    number: "",
    holder: "",
    expiry: "",
    cvv: "",
  });

  const basePrice = product?.price ?? 0;
  const hasCustomization = playerName.length > 0 || playerNumber.length > 0;
  const customFee = hasCustomization ? CUSTOMIZATION_FEE : 0;
  const total = basePrice + customFee + SHIPPING_FEE;

  const customLabel =
    playerName || playerNumber
      ? `${[playerName, playerNumber ? `#${playerNumber}` : ""]
          .filter(Boolean)
          .join(" ")}`
      : "";

  const animateProgress = (toStep: number) => {
    Animated.timing(progressAnim, {
      toValue: toStep,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const goNext = async () => {
    if (step === 0 && !validateShipping()) return;
    if (step === 1 && !validatePayment()) return;
    if (step === 2) {
      const confirmed = await showConfirm({
        title: tr("customCheckout.confirmTitle"),
        message: tr("customCheckout.confirmMsg", {
          amount: total.toFixed(2),
          currency: product?.currency,
        }),
        confirmText: tr("customCheckout.confirmPay"),
        cancelText: tr("common.cancel"),
        tone: "warning",
      });
      if (confirmed) handlePlaceOrder();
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
    const { fullName, phone, address, city } = shipping;
    if (!fullName.trim() || !phone.trim() || !address.trim() || !city.trim()) {
      showAlert({
        title: tr("customCheckout.missingInfo"),
        message: tr("customCheckout.missingShipping"),
        tone: "warning",
      });
      return false;
    }
    if (phone.trim().length < 8) {
      showAlert({
        title: tr("customCheckout.invalidPhone"),
        message: tr("customCheckout.invalidPhoneMsg"),
        tone: "warning",
      });
      return false;
    }
    return true;
  };

  const validatePayment = (): boolean => {
    const { number, holder, expiry, cvv } = cardInfo;
    if (!number.trim() || !holder.trim() || !expiry.trim() || !cvv.trim()) {
      showAlert({
        title: tr("customCheckout.missingInfo"),
        message: tr("customCheckout.missingCard"),
        tone: "warning",
      });
      return false;
    }
    return true;
  };

  const handlePlaceOrder = async () => {
    await showAlert({
      title: tr("customCheckout.orderPlaced"),
      message: tr("customCheckout.orderPlacedMsg"),
      tone: "success",
    });
    router.replace("/(tabs)/home");
  };

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1, 2],
    outputRange: ["16%", "50%", "100%"],
  });

  // ── Step indicator ──
  const renderStepIndicator = () => (
    <View style={s.stepIndicator}>
      {STEP_KEYS.map((labelKey, i) => {
        const done = i < step;
        const active = i === step;
        return (
          <View key={labelKey} style={s.stepItem}>
            <View
              style={[
                s.stepCircle,
                active && s.stepCircleActive,
                done && s.stepCircleDone,
              ]}
            >
              {done ? (
                <Ionicons name="checkmark" size={scale(14)} color="#fff" />
              ) : (
                <Text style={[s.stepNum, active && s.stepNumActive]}>
                  {i + 1}
                </Text>
              )}
            </View>
            <Text
              style={[
                s.stepLabel,
                active && s.stepLabelActive,
                done && s.stepLabelDone,
              ]}
            >
              {tr(labelKey)}
            </Text>
          </View>
        );
      })}
      <View style={s.progressTrack}>
        <Animated.View style={[s.progressFill, { width: progressWidth }]} />
      </View>
    </View>
  );

  // ── Step 1: Shipping ──
  const renderShipping = () => (
    <View style={s.section}>
      <Text style={s.sectionTitle}>{tr("customCheckout.shippingAddress")}</Text>
      <Text style={s.sectionSubtitle}>{tr("customCheckout.shippingSub")}</Text>

      {/* Product summary */}
      {product && (
        <View style={s.productCard}>
          <Image source={{ uri: product.thumbnail }} style={s.productImage} />
          <View style={s.productInfo}>
            <Text style={s.productTitle} numberOfLines={1}>
              {product.title}
            </Text>
            <Text style={s.productMeta}>
              {tr("customCheckout.sizeLabel", { size: selectedSize })}
              {customLabel ? ` · ${customLabel}` : ""}
            </Text>
            <Text style={s.productPrice}>
              {total.toFixed(2)} {product.currency}
            </Text>
          </View>
        </View>
      )}

      <View style={s.inputGroup}>
        <View style={s.inputIcon}>
          <Ionicons name="person-outline" size={scale(18)} color="#999" />
        </View>
        <TextInput
          style={s.input}
          placeholder={tr("customCheckout.fullName")}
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
          placeholder={tr("customCheckout.phone")}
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
          placeholder={tr("customCheckout.street")}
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
            placeholder={tr("customCheckout.city")}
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
            placeholder={tr("customCheckout.postalCode")}
            placeholderTextColor="#aaa"
            keyboardType="number-pad"
            value={shipping.postalCode}
            onChangeText={(t) => setShipping((p) => ({ ...p, postalCode: t }))}
          />
        </View>
      </View>

      <View style={s.deliveryNote}>
        <Ionicons name="time-outline" size={scale(16)} color="#f9b418" />
        <Text style={s.deliveryNoteText}>
          {tr("customCheckout.estDelivery")}
        </Text>
      </View>
    </View>
  );

  // ── Step 2: Payment (card only) ──
  const renderPayment = () => (
    <View style={s.section}>
      <Text style={s.sectionTitle}>{tr("customCheckout.cardPayment")}</Text>
      <Text style={s.sectionSubtitle}>
        {tr("customCheckout.cardPaymentSub")}
      </Text>

      <View style={s.cardForm}>
        <View style={s.inputGroup}>
          <View style={s.inputIcon}>
            <Ionicons name="card-outline" size={scale(18)} color="#999" />
          </View>
          <TextInput
            style={s.input}
            placeholder={tr("customCheckout.cardNumber")}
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
            placeholder={tr("customCheckout.cardHolder")}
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

      <View style={s.secureNote}>
        <Ionicons name="lock-closed-outline" size={scale(14)} color="#2e7d32" />
        <Text style={s.secureNoteText}>
          {tr("customCheckout.secureNote")}
        </Text>
      </View>
    </View>
  );

  // ── Step 3: Review ──
  const renderReview = () => (
    <View style={s.section}>
      <Text style={s.sectionTitle}>{tr("customCheckout.orderReview")}</Text>
      <Text style={s.sectionSubtitle}>{tr("customCheckout.orderReviewSub")}</Text>

      {/* Shipping summary */}
      <View style={s.reviewCard}>
        <View style={s.reviewCardHeader}>
          <Ionicons name="location" size={scale(16)} color="#f9b418" />
          <Text style={s.reviewCardTitle}>{tr("customCheckout.shipping")}</Text>
          <TouchableOpacity
            onPress={() => {
              setStep(0);
              animateProgress(0);
            }}
          >
            <Text style={s.editLink}>{tr("customCheckout.edit")}</Text>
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

      {/* Payment summary */}
      <View style={s.reviewCard}>
        <View style={s.reviewCardHeader}>
          <Ionicons name="card" size={scale(16)} color="#f9b418" />
          <Text style={s.reviewCardTitle}>{tr("customCheckout.payment")}</Text>
          <TouchableOpacity
            onPress={() => {
              setStep(1);
              animateProgress(1);
            }}
          >
            <Text style={s.editLink}>{tr("customCheckout.edit")}</Text>
          </TouchableOpacity>
        </View>
        <Text style={s.reviewText}>
          {tr("customCheckout.cardEnding", {
            last4: cardInfo.number.slice(-4),
          })}
        </Text>
      </View>

      {/* Custom item */}
      {product && (
        <View style={s.reviewCard}>
          <View style={s.reviewCardHeader}>
            <Ionicons name="shirt" size={scale(16)} color="#f9b418" />
            <Text style={s.reviewCardTitle}>{tr("customCheckout.customJersey")}</Text>
          </View>
          <View style={s.productCard}>
            <Image
              source={{ uri: product.thumbnail }}
              style={s.productImage}
            />
            <View style={s.productInfo}>
              <Text style={s.productTitle} numberOfLines={1}>
                {product.title}
              </Text>
              <Text style={s.productMeta}>
                {tr("customCheckout.sizeLabel", { size: selectedSize })}
              </Text>
              {customLabel ? (
                <Text style={s.productMeta}>
                  {tr("customCheckout.custom", { label: customLabel })}
                </Text>
              ) : null}
            </View>
          </View>
        </View>
      )}

      {/* Price summary */}
      <View style={s.priceSummary}>
        <View style={s.priceRow}>
          <Text style={s.priceLabel}>{tr("customCheckout.jersey")}</Text>
          <Text style={s.priceValue}>
            {basePrice.toFixed(2)} {product?.currency}
          </Text>
        </View>
        {customFee > 0 && (
          <View style={s.priceRow}>
            <Text style={s.priceLabel}>{tr("customCheckout.customization")}</Text>
            <Text style={s.priceValue}>
              {customFee.toFixed(2)} {product?.currency}
            </Text>
          </View>
        )}
        <View style={s.priceRow}>
          <Text style={s.priceLabel}>{tr("customCheckout.shipping")}</Text>
          <Text style={s.priceValue}>
            {SHIPPING_FEE.toFixed(2)} {product?.currency}
          </Text>
        </View>
        <View style={s.priceDivider} />
        <View style={s.priceRow}>
          <Text style={s.totalLabel}>{tr("customCheckout.total")}</Text>
          <Text style={s.totalValue}>
            {total.toFixed(2)} {product?.currency}
          </Text>
        </View>
      </View>
    </View>
  );

  const stepContent = [renderShipping, renderPayment, renderReview];
  const nextLabels = [
    tr("customCheckout.continueToPayment"),
    tr("customCheckout.reviewOrder"),
    tr("customCheckout.placeOrder"),
  ];

  if (isLoading) {
    return (
      <View
        style={[s.screen, { alignItems: "center", justifyContent: "center" }]}
      >
        <ActivityIndicator size="large" color="#9b1917" />
      </View>
    );
  }

  if (!product) {
    return (
      <View
        style={[s.screen, { alignItems: "center", justifyContent: "center" }]}
      >
        <Text style={{ color: "#333", fontSize: scale(16) }}>
          {tr("customCheckout.notFound")}
        </Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={s.screen}
      behavior="padding"
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
    >
      {/* Header */}
      <View style={s.header}>
        <TouchableOpacity
          onPress={goBack}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="arrow-back" size={scale(22)} color="#fff" />
        </TouchableOpacity>
        <Text style={s.headerTitle}>{tr("customCheckout.customCheckout")}</Text>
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
          <TouchableOpacity
            style={s.backBtn}
            onPress={goBack}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={scale(18)} color="#333" />
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={[s.nextBtn, step === 2 && s.placeOrderBtn]}
          onPress={goNext}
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
            {nextLabels[step]}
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
