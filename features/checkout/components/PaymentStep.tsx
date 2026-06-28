import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { Text, TouchableOpacity, View } from "react-native";
import { scale } from "@/shared/utils/responsive";
import type { PaymentMethod } from "../checkout.types";
import { checkoutStyles as s } from "../screen/checkoutScreen.styles";

type Props = {
  paymentMethod: PaymentMethod;
  setPaymentMethod: (m: PaymentMethod) => void;
  /** Custom items force card payment (COD disabled). */
  hasCustomItems: boolean;
};

/** Step 2 — payment method (COD / card), with the custom-item COD lock note. */
export function PaymentStep({
  paymentMethod,
  setPaymentMethod,
  hasCustomItems,
}: Props) {
  const { t } = useTranslation();
  return (
    <View style={s.section}>
      <Text style={s.sectionTitle}>{t("checkout.paymentMethod")}</Text>
      <Text style={s.sectionSubtitle}>{t("checkout.paymentMethodSub")}</Text>

      {hasCustomItems && (
        <View style={s.codDisabledNote}>
          <Ionicons name="information-circle" size={scale(16)} color="#e65100" />
          <Text style={s.codDisabledText}>{t("checkout.codUnavailable")}</Text>
        </View>
      )}

      <TouchableOpacity
        style={[
          s.paymentOption,
          paymentMethod === "cod" && s.paymentOptionActive,
          hasCustomItems && s.paymentOptionDisabled,
        ]}
        onPress={() => {
          if (hasCustomItems) return;
          setPaymentMethod("cod");
        }}
        activeOpacity={hasCustomItems ? 1 : 0.7}
      >
        <View style={[s.radioOuter, paymentMethod === "cod" && s.radioOuterActive]}>
          {paymentMethod === "cod" && <View style={s.radioInner} />}
        </View>
        <View style={s.paymentIconWrap}>
          <Ionicons
            name="cash-outline"
            size={scale(22)}
            color={paymentMethod === "cod" ? "#f9b418" : "#888"}
          />
        </View>
        <View style={s.paymentTextWrap}>
          <Text
            style={[s.paymentLabel, paymentMethod === "cod" && s.paymentLabelActive]}
          >
            {t("checkout.cod")}
          </Text>
          <Text style={s.paymentSub}>{t("checkout.codSub")}</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={[s.paymentOption, paymentMethod === "card" && s.paymentOptionActive]}
        onPress={() => setPaymentMethod("card")}
        activeOpacity={0.7}
      >
        <View style={[s.radioOuter, paymentMethod === "card" && s.radioOuterActive]}>
          {paymentMethod === "card" && <View style={s.radioInner} />}
        </View>
        <View style={s.paymentIconWrap}>
          <Ionicons
            name="card-outline"
            size={scale(22)}
            color={paymentMethod === "card" ? "#f9b418" : "#888"}
          />
        </View>
        <View style={s.paymentTextWrap}>
          <Text
            style={[s.paymentLabel, paymentMethod === "card" && s.paymentLabelActive]}
          >
            {t("checkout.card")}
          </Text>
          <Text style={s.paymentSub}>{t("checkout.cardSub")}</Text>
        </View>
      </TouchableOpacity>

      {paymentMethod === "card" && (
        <View style={s.codDisabledNote}>
          <Ionicons name="information-circle" size={scale(16)} color="#e65100" />
          <Text style={s.codDisabledText}>{t("checkout.cardNote")}</Text>
        </View>
      )}
    </View>
  );
}
