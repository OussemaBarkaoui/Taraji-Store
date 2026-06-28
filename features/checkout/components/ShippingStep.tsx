import { Ionicons } from "@expo/vector-icons";
import { Dispatch, SetStateAction } from "react";
import { useTranslation } from "react-i18next";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { scale } from "@/shared/utils/responsive";
import type { Address } from "@/features/profile/types";
import type { BillingInfo, ShippingInfo } from "../checkout.types";
import { checkoutStyles as s } from "../screen/checkoutScreen.styles";

type Props = {
  shipping: ShippingInfo;
  setShipping: Dispatch<SetStateAction<ShippingInfo>>;
  billing: BillingInfo;
  setBilling: Dispatch<SetStateAction<BillingInfo>>;
  differentBilling: boolean;
  setDifferentBilling: Dispatch<SetStateAction<boolean>>;
  savedAddresses: Address[];
  selectedAddressId: string | null;
  onSelectAddress: (a: Address) => void;
  onNewAddress: () => void;
};

/** Step 1 — shipping address (saved picker + manual entry + optional billing). */
export function ShippingStep({
  shipping,
  setShipping,
  billing,
  setBilling,
  differentBilling,
  setDifferentBilling,
  savedAddresses,
  selectedAddressId,
  onSelectAddress,
  onNewAddress,
}: Props) {
  const { t } = useTranslation();
  return (
    <View style={s.section}>
      <Text style={s.sectionTitle}>{t("checkout.shippingAddress")}</Text>
      <Text style={s.sectionSubtitle}>{t("checkout.shippingAddressSub")}</Text>

      {savedAddresses.length > 0 && (
        <View style={s.savedWrap}>
          <Text style={s.savedTitle}>{t("checkout.savedAddresses")}</Text>
          {savedAddresses.map((a) => {
            const active = selectedAddressId === a._id;
            return (
              <TouchableOpacity
                key={a._id}
                style={[s.savedCard, active && s.savedCardActive]}
                activeOpacity={0.7}
                onPress={() => onSelectAddress(a)}
              >
                <View style={[s.radioOuter, active && s.radioOuterActive]}>
                  {active && <View style={s.radioInner} />}
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={s.savedLabel}>
                    {a.label || "Address"}
                    {a.isDefault ? `  ·  ${t("checkout.default")}` : ""}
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
            style={[s.savedCard, selectedAddressId === null && s.savedCardActive]}
            activeOpacity={0.7}
            onPress={onNewAddress}
          >
            <View
              style={[s.radioOuter, selectedAddressId === null && s.radioOuterActive]}
            >
              {selectedAddressId === null && <View style={s.radioInner} />}
            </View>
            <Ionicons
              name="add-circle-outline"
              size={scale(18)}
              color="#999"
              style={{ marginRight: scale(8) }}
            />
            <Text style={s.savedLabel}>{t("checkout.useNewAddress")}</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={s.inputGroup}>
        <View style={s.inputIcon}>
          <Ionicons name="person-outline" size={scale(18)} color="#999" />
        </View>
        <TextInput
          style={s.input}
          placeholder={t("checkout.fullName")}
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
          placeholder={t("checkout.phone")}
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
          placeholder={t("checkout.street")}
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
            placeholder={t("checkout.city")}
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
            placeholder={t("checkout.postalCode")}
            placeholderTextColor="#aaa"
            keyboardType="number-pad"
            value={shipping.postalCode}
            onChangeText={(t) => setShipping((p) => ({ ...p, postalCode: t }))}
          />
        </View>
      </View>

      <TouchableOpacity
        style={s.billingToggle}
        onPress={() => setDifferentBilling((v) => !v)}
        activeOpacity={0.7}
      >
        <View style={[s.checkbox, differentBilling && s.checkboxActive]}>
          {differentBilling && (
            <Ionicons name="checkmark" size={scale(14)} color="#fff" />
          )}
        </View>
        <Text style={s.billingToggleText}>{t("checkout.differentBilling")}</Text>
      </TouchableOpacity>

      {differentBilling && (
        <View style={s.billingSection}>
          <Text style={s.billingSectionLabel}>{t("checkout.billingAddress")}</Text>

          <View style={s.inputGroup}>
            <View style={s.inputIcon}>
              <Ionicons name="person-outline" size={scale(18)} color="#999" />
            </View>
            <TextInput
              style={s.input}
              placeholder={t("checkout.fullName")}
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
              placeholder={t("checkout.phone")}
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
              placeholder={t("checkout.street")}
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
                placeholder={t("checkout.city")}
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
                placeholder={t("checkout.postalCodeReq")}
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
        <Text style={s.deliveryNoteText}>{t("checkout.estDelivery")}</Text>
      </View>
    </View>
  );
}
