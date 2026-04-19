import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
  Alert,
  Animated,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { scale } from "@/shared/utils/responsive";
import { products } from "@/features/product/data/products";
import { customCheckoutStyles as s } from "./customCheckoutScreen.styles";

const SHIPPING_FEE = 7.0;
const CUSTOMIZATION_FEE = 25;
const STEPS = ["Shipping", "Payment", "Review"];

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
  const router = useRouter();
  const params = useLocalSearchParams<{
    productId: string;
    playerName?: string;
    playerNumber?: string;
    selectedSize?: string;
  }>();

  const product = products.find((p) => p.id === params.productId);
  const playerName = params.playerName ?? "";
  const playerNumber = params.playerNumber ?? "";
  const selectedSize = params.selectedSize ?? product?.sizes[0] ?? "TU";

  const [step, setStep] = useState(0);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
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

  const goNext = () => {
    if (step === 0 && !validateShipping()) return;
    if (step === 1 && !validatePayment()) return;
    if (step === 2) {
      setShowConfirmModal(true);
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
      Alert.alert("Missing Info", "Please fill in all required shipping fields.");
      return false;
    }
    if (phone.trim().length < 8) {
      Alert.alert("Invalid Phone", "Please enter a valid phone number.");
      return false;
    }
    return true;
  };

  const validatePayment = (): boolean => {
    const { number, holder, expiry, cvv } = cardInfo;
    if (!number.trim() || !holder.trim() || !expiry.trim() || !cvv.trim()) {
      Alert.alert("Missing Info", "Please fill in all card details.");
      return false;
    }
    return true;
  };

  const handlePlaceOrder = () => {
    setShowConfirmModal(false);
    Alert.alert(
      "Order Placed!",
      "Your customized jersey order has been placed successfully. You will receive a confirmation shortly.",
      [{ text: "OK", onPress: () => router.replace("/(tabs)/home") }]
    );
  };

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1, 2],
    outputRange: ["16%", "50%", "100%"],
  });

  // ── Step indicator ──
  const renderStepIndicator = () => (
    <View style={s.stepIndicator}>
      {STEPS.map((label, i) => {
        const done = i < step;
        const active = i === step;
        return (
          <View key={label} style={s.stepItem}>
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
              {label}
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
      <Text style={s.sectionTitle}>Shipping Address</Text>
      <Text style={s.sectionSubtitle}>
        Where should we deliver your custom jersey?
      </Text>

      {/* Product summary */}
      {product && (
        <View style={s.productCard}>
          <Image source={{ uri: product.thumbnail }} style={s.productImage} />
          <View style={s.productInfo}>
            <Text style={s.productTitle} numberOfLines={1}>
              {product.title}
            </Text>
            <Text style={s.productMeta}>
              Size: {selectedSize}
              {customLabel ? ` · ${customLabel}` : ""}
            </Text>
            <Text style={s.productPrice}>
              {total.toFixed(2)} {product.currency}
            </Text>
          </View>
        </View>
      )}

      {/* Warning banner */}
      <View style={s.warningBanner}>
        <Ionicons name="warning" size={scale(22)} color="#e65100" />
        <View style={s.warningTextWrap}>
          <Text style={s.warningTitle}>No Returns on Custom Orders</Text>
          <Text style={s.warningText}>
            Customized products are made-to-order and cannot be returned or
            refunded. Payment is by card only.
          </Text>
        </View>
      </View>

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

      <View style={s.deliveryNote}>
        <Ionicons name="time-outline" size={scale(16)} color="#f9b418" />
        <Text style={s.deliveryNoteText}>
          Estimated delivery: 5-7 business days (custom orders)
        </Text>
      </View>
    </View>
  );

  // ── Step 2: Payment (card only) ──
  const renderPayment = () => (
    <View style={s.section}>
      <Text style={s.sectionTitle}>Card Payment</Text>
      <Text style={s.sectionSubtitle}>
        Custom orders require online card payment
      </Text>

      <View style={s.cardOnlyNote}>
        <Ionicons name="card" size={scale(22)} color="#f9b418" />
        <Text style={s.cardOnlyNoteText}>
          Cash on delivery is not available for customized products. Please pay
          by credit or debit card.
        </Text>
      </View>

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

      <View style={s.secureNote}>
        <Ionicons name="lock-closed-outline" size={scale(14)} color="#2e7d32" />
        <Text style={s.secureNoteText}>
          Your payment information is secure and encrypted
        </Text>
      </View>
    </View>
  );

  // ── Step 3: Review ──
  const renderReview = () => (
    <View style={s.section}>
      <Text style={s.sectionTitle}>Order Review</Text>
      <Text style={s.sectionSubtitle}>Please confirm your order details</Text>

      {/* Warning reminder */}
      <View style={s.warningBanner}>
        <Ionicons name="warning" size={scale(22)} color="#e65100" />
        <View style={s.warningTextWrap}>
          <Text style={s.warningTitle}>Final Reminder</Text>
          <Text style={s.warningText}>
            This is a custom order. Once placed, it cannot be cancelled,
            returned, or refunded.
          </Text>
        </View>
      </View>

      {/* Shipping summary */}
      <View style={s.reviewCard}>
        <View style={s.reviewCardHeader}>
          <Ionicons name="location" size={scale(16)} color="#f9b418" />
          <Text style={s.reviewCardTitle}>Shipping</Text>
          <TouchableOpacity
            onPress={() => {
              setStep(0);
              animateProgress(0);
            }}
          >
            <Text style={s.editLink}>Edit</Text>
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
          <Text style={s.reviewCardTitle}>Payment</Text>
          <TouchableOpacity
            onPress={() => {
              setStep(1);
              animateProgress(1);
            }}
          >
            <Text style={s.editLink}>Edit</Text>
          </TouchableOpacity>
        </View>
        <Text style={s.reviewText}>
          Card ending in {cardInfo.number.slice(-4)}
        </Text>
      </View>

      {/* Custom item */}
      {product && (
        <View style={s.reviewCard}>
          <View style={s.reviewCardHeader}>
            <Ionicons name="shirt" size={scale(16)} color="#f9b418" />
            <Text style={s.reviewCardTitle}>Custom Jersey</Text>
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
              <Text style={s.productMeta}>Size: {selectedSize}</Text>
              {customLabel ? (
                <Text style={s.productMeta}>Custom: {customLabel}</Text>
              ) : null}
            </View>
          </View>
        </View>
      )}

      {/* Price summary */}
      <View style={s.priceSummary}>
        <View style={s.priceRow}>
          <Text style={s.priceLabel}>Jersey</Text>
          <Text style={s.priceValue}>
            {basePrice.toFixed(2)} {product?.currency}
          </Text>
        </View>
        {customFee > 0 && (
          <View style={s.priceRow}>
            <Text style={s.priceLabel}>Customization</Text>
            <Text style={s.priceValue}>
              {customFee.toFixed(2)} {product?.currency}
            </Text>
          </View>
        )}
        <View style={s.priceRow}>
          <Text style={s.priceLabel}>Shipping</Text>
          <Text style={s.priceValue}>
            {SHIPPING_FEE.toFixed(2)} {product?.currency}
          </Text>
        </View>
        <View style={s.priceDivider} />
        <View style={s.priceRow}>
          <Text style={s.totalLabel}>Total</Text>
          <Text style={s.totalValue}>
            {total.toFixed(2)} {product?.currency}
          </Text>
        </View>
      </View>
    </View>
  );

  const stepContent = [renderShipping, renderPayment, renderReview];
  const nextLabels = ["Continue to Payment", "Review Order", "Place Order"];

  if (!product) {
    return (
      <View
        style={[s.screen, { alignItems: "center", justifyContent: "center" }]}
      >
        <Text style={{ color: "#333", fontSize: scale(16) }}>
          Product not found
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
        <Text style={s.headerTitle}>Custom Checkout</Text>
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

      {/* Confirmation modal */}
      <Modal
        visible={showConfirmModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowConfirmModal(false)}
      >
        <View style={s.modalOverlay}>
          <View style={s.modalCard}>
            <View style={s.modalIconWrap}>
              <Ionicons name="warning" size={scale(30)} color="#e65100" />
            </View>
            <Text style={s.modalTitle}>Confirm Custom Order</Text>
            <Text style={s.modalText}>
              Once you place this order, it cannot be cancelled, returned, or
              refunded. Payment of{" "}
              <Text style={{ fontWeight: "800", color: "#1a1a1a" }}>
                {total.toFixed(2)} {product.currency}
              </Text>{" "}
              will be charged to your card immediately.
            </Text>
            <View style={s.modalBtnRow}>
              <TouchableOpacity
                style={s.modalCancelBtn}
                onPress={() => setShowConfirmModal(false)}
              >
                <Text style={s.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={s.modalConfirmBtn}
                onPress={handlePlaceOrder}
              >
                <Text style={s.modalConfirmText}>Confirm & Pay</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}
