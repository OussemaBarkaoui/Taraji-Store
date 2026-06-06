import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { scale } from "@/shared/utils/responsive";
import { COLORS } from "@/features/order/data/OrderConstants";
import { useLoyaltyHistory } from "../hooks/useLoyalty";
import type { LoyaltyTransaction } from "../types/loyalty";
import { pointsHistoryStyles as styles } from "./PointsHistory.styles";

const formatRelative = (iso: string): string => {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "";
  const diff = Date.now() - then;
  const sec = Math.floor(diff / 1000);
  if (sec < 60) return "just now";
  const min = Math.floor(sec / 60);
  if (min < 60) return `${min} minute${min === 1 ? "" : "s"} ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr} hour${hr === 1 ? "" : "s"} ago`;
  const days = Math.floor(hr / 24);
  if (days < 7) return `${days} day${days === 1 ? "" : "s"} ago`;
  return new Date(iso).toLocaleDateString();
};

const describe = (
  tx: LoyaltyTransaction,
): { title: string } => {
  const orderShort = tx.orderId ? tx.orderId.slice(0, 7) : "";
  switch (tx.reason) {
    case "order_delivered":
      return { title: `Order #${orderShort} delivered` };
    case "order_refunded":
      return { title: `Order #${orderShort} refunded` };
    case "signup_bonus":
      return { title: "Welcome bonus 🎉" };
    case "reward_redemption":
      return { title: tx.note?.trim() || "Reward redeemed 🎁" };
    case "admin_adjustment":
      return { title: tx.note?.trim() || "Adjustment" };
    default:
      return { title: tx.note?.trim() || "Adjustment" };
  }
};

export function PointsHistory() {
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
        <Text style={styles.headerTitle}>Points history ({count})</Text>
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
              <Text style={styles.emptyText}>No points yet.</Text>
            </View>
          ) : (
            items.map((tx, i) => {
              const { title } = describe(tx);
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
                      {formatRelative(tx.createdAt)}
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
