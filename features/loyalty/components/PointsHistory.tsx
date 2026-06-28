import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { TFunction } from "i18next";
import { Text, TouchableOpacity, View } from "react-native";
import { scale } from "@/shared/utils/responsive";
import { COLORS } from "@/features/order/data/OrderConstants";
import { useLoyaltyHistory } from "../hooks/useLoyalty";
import type { LoyaltyTransaction } from "../types/loyalty";
import { pointsHistoryStyles as styles } from "./PointsHistory.styles";

const formatRelative = (iso: string, t: TFunction): string => {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "";
  const diff = Date.now() - then;
  const sec = Math.floor(diff / 1000);
  if (sec < 60) return t("loyalty.justNow");
  const min = Math.floor(sec / 60);
  if (min < 60) return t("loyalty.minutesAgo", { count: min });
  const hr = Math.floor(min / 60);
  if (hr < 24) return t("loyalty.hoursAgo", { count: hr });
  const days = Math.floor(hr / 24);
  if (days < 7) return t("loyalty.daysAgo", { count: days });
  return new Date(iso).toLocaleDateString();
};

const describe = (
  tx: LoyaltyTransaction,
  t: TFunction,
): { title: string } => {
  const orderShort = tx.orderId ? tx.orderId.slice(0, 7) : "";
  switch (tx.reason) {
    case "order_delivered":
      return { title: t("loyalty.orderDelivered", { id: orderShort }) };
    case "order_refunded":
      return { title: t("loyalty.orderRefunded", { id: orderShort }) };
    case "signup_bonus":
      return { title: t("loyalty.welcomeBonus") };
    case "reward_redemption":
      return { title: tx.note?.trim() || t("loyalty.rewardRedeemed") };
    case "admin_adjustment":
      return { title: tx.note?.trim() || t("loyalty.adjustment") };
    default:
      return { title: tx.note?.trim() || t("loyalty.adjustment") };
  }
};

export function PointsHistory() {
  const { t } = useTranslation();
  const { data } = useLoyaltyHistory();
  const [open, setOpen] = useState(false);

  const items = data ?? [];
  const count = items.length;

  return (
    <View style={styles.section}>
      <TouchableOpacity
        style={styles.header}
        onPress={() => setOpen((v) => !v)}
        activeOpacity={0.7}
      >
        <Text style={styles.headerTitle}>
          {t("loyalty.pointsHistory", { count })}
        </Text>
        <Ionicons
          name={open ? "chevron-up" : "chevron-down"}
          size={scale(18)}
          color={COLORS.MUTED}
        />
      </TouchableOpacity>

      {open && (
        <View style={styles.list}>
          {items.length === 0 ? (
            <View style={styles.empty}>
              <Text style={styles.emptyText}>{t("loyalty.noPoints")}</Text>
            </View>
          ) : (
            items.map((tx, i) => {
              const { title } = describe(tx, t);
              const positive = tx.points >= 0;
              return (
                <View
                  key={tx._id}
                  style={[
                    styles.row,
                    i === items.length - 1 && styles.rowLast,
                  ]}
                >
                  <View style={styles.rowInfo}>
                    <Text style={styles.rowTitle} numberOfLines={1}>
                      {title}
                    </Text>
                    <Text style={styles.rowDate}>
                      {formatRelative(tx.createdAt, t)}
                    </Text>
                  </View>
                  <Text
                    style={[
                      styles.rowAmount,
                      positive
                        ? styles.amountPositive
                        : styles.amountNegative,
                    ]}
                  >
                    {positive ? "+" : ""}
                    {tx.points.toLocaleString()}
                  </Text>
                </View>
              );
            })
          )}
        </View>
      )}
    </View>
  );
}
