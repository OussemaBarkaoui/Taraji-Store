import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";
import type { CartLine } from "@/features/cart/context/CartContext";
import { resolveSwatch } from "@/features/cart/lib/colorSwatch";
import { stockLabelText } from "@/features/product/lib/stock";
import { CartScreensStyles as s } from "../screens/CartScreen.styles";

/**
 * Customized jerseys are all the same base product (home kit). Override the
 * cart's image + title so the line reflects the customize flow's artwork.
 */
const CUSTOM_JERSEY_IMAGE = require("@/assets/customization/customization-image.png");
const CUSTOM_JERSEY_TITLE = "HOME KIT 25-26 STADIUM EDITION";

type Props = {
  item: CartLine;
  /** Stock warning message for this line, or null when fine. */
  stockMsg: string | null;
  onRemove: (item: CartLine) => void;
  onIncrease: (item: CartLine) => void;
  onDecrease: (item: CartLine) => void;
};

/** A single cart line: image, title, size/color/stock meta, price + qty controls. */
export function CartLineItem({
  item,
  stockMsg,
  onRemove,
  onIncrease,
  onDecrease,
}: Props) {
  const { t } = useTranslation();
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
    <View style={s.cartItem}>
      <Image
        source={item.isCustom ? CUSTOM_JERSEY_IMAGE : { uri: item.product.thumbnail }}
        style={s.itemImage}
        resizeMode="cover"
      />
      <View style={s.itemDetails}>
        <View style={s.itemTopRow}>
          <View style={{ flex: 1 }}>
            <Text style={s.itemTitle} numberOfLines={2}>
              {item.isCustom ? CUSTOM_JERSEY_TITLE : item.product.title}
            </Text>
            {item.isCustom && (
              <View style={s.customBadge}>
                <Ionicons name="color-wand" size={scale(11)} color="#9b1917" />
                <Text style={s.customBadgeText}>{t("cart.customized")}</Text>
              </View>
            )}
          </View>
          <TouchableOpacity
            onPress={() => onRemove(item)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="trash-outline" size={scale(18)} color="#9b1917" />
          </TouchableOpacity>
        </View>

        <View style={s.itemMeta}>
          <View style={s.metaBadge}>
            <Text style={s.metaBadgeText}>{t("cart.size", { size: item.size })}</Text>
          </View>
          {item.isCustom && customLabel ? (
            <View style={[s.metaBadge, s.customMetaBadge]}>
              <Text style={[s.metaBadgeText, s.customMetaText]}>{customLabel}</Text>
            </View>
          ) : item.color && item.color !== "Default" ? (
            <View style={[s.metaBadge, s.colorBadge]}>
              <View
                style={[s.colorDot, { backgroundColor: resolveSwatch(item.color) }]}
              />
              <Text style={[s.metaBadgeText, s.colorBadgeText]}>{item.color}</Text>
            </View>
          ) : null}
          {item.isCustom ? (
            <Text style={s.nonRefundableLabel}>{t("cart.nonRefundable")}</Text>
          ) : (
            item.product.stockLabel && (
              <Text style={s.stockLabel}>
                {stockLabelText(item.product.stockLabel, t)}
              </Text>
            )
          )}
        </View>

        <View style={s.itemBottomRow}>
          <Text style={s.itemPrice}>
            {(unitPrice * item.quantity).toFixed(2)}{" "}
            <Text style={s.itemCurrency}>{item.product.currency}</Text>
          </Text>
          {item.isCustom ? (
            <View style={s.qtyLockedWrap}>
              <Ionicons name="lock-closed" size={scale(11)} color="#999" />
              <Text style={s.qtyLockedText}>{t("cart.qty", { n: item.quantity })}</Text>
            </View>
          ) : (
            <View style={s.quantityControls}>
              <TouchableOpacity style={s.qtyBtn} onPress={() => onDecrease(item)}>
                <Ionicons name="remove" size={scale(16)} color="#333" />
              </TouchableOpacity>
              <Text style={s.qtyValue}>{item.quantity}</Text>
              <TouchableOpacity
                style={[s.qtyBtn, s.qtyBtnPlus]}
                onPress={() => onIncrease(item)}
              >
                <Ionicons name="add" size={scale(16)} color="#fff" />
              </TouchableOpacity>
            </View>
          )}
        </View>

        {stockMsg && (
          <View style={lineStyles.warn}>
            <Ionicons name="alert-circle" size={scale(13)} color="#c0392b" />
            <Text style={lineStyles.warnText}>{stockMsg}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const lineStyles = StyleSheet.create({
  warn: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(5),
    marginTop: verticalScale(8),
  },
  warnText: { fontSize: scale(11), color: "#c0392b", fontWeight: "700" },
});
