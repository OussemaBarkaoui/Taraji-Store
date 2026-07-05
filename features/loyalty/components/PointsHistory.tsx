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

// Show a short, scannable slice by default; reveal more on demand so the
// section never becomes an endless wall inside the rewards scroll view.
const INITIAL_VISIBLE = 4;
const PAGE = 6;

const EARN = "#2e7d32";
const EARN_BG = "#e8f5e9";
const SPEND = "#c77f0e";
const SPEND_BG = "#fbefda";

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

const describe = (tx: LoyaltyTransaction, t: TFunction): string => {
  const orderShort = tx.orderId ? tx.orderId.slice(0, 7) : "";
  switch (tx.reason) {
    case "order_delivered":
      return t("loyalty.orderDelivered", { id: orderShort });
    case "order_refunded":
      return t("loyalty.orderRefunded", { id: orderShort });
    case "signup_bonus":
      return t("loyalty.welcomeBonus");
    case "reward_redemption":
      return tx.note?.trim() || t("loyalty.rewardRedeemed");
    default:
      return tx.note?.trim() || t("loyalty.adjustment");
  }
};

const iconFor = (reason: string): keyof typeof Ionicons.glyphMap => {
  switch (reason) {
    case "order_delivered":
      return "cube";
    case "order_refunded":
      return "arrow-undo";
    case "signup_bonus":
      return "gift";
    case "reward_redemption":
      return "pricetag";
    case "admin_adjustment":
      return "options";
    default:
      return "sparkles";
  }
};

export function PointsHistory() {
  const { t } = useTranslation();
  const { data } = useLoyaltyHistory();
  const items = data ?? [];
  const count = items.length;

  const [visible, setVisible] = useState(INITIAL_VISIBLE);
  const shown = items.slice(0, visible);
  const canShowMore = visible < count;
  const expanded = visible > INITIAL_VISIBLE;

  return (
    <View style={styles.section}>
      <View style={styles.headerRow}>
        <View style={styles.headerLeft}>
          <View style={styles.headerIcon}>
            <Ionicons name="time-outline" size={scale(15)} color={COLORS.GOLD} />
          </View>
          <Text style={styles.headerTitle}>{t("loyalty.history")}</Text>
        </View>
        {count > 0 && (
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{count}</Text>
          </View>
        )}
      </View>

      <View style={styles.card}>
        {count === 0 ? (
          <View style={styles.empty}>
            <Ionicons name="sparkles-outline" size={scale(30)} color="#ddd" />
            <Text style={styles.emptyText}>{t("loyalty.noPoints")}</Text>
          </View>
        ) : (
          <>
            {shown.map((tx, i) => {
              const earn = tx.points >= 0;
              const fg = earn ? EARN : SPEND;
              const bg = earn ? EARN_BG : SPEND_BG;
              const isFirst = i === 0;
              const isLast = i === shown.length - 1;
              return (
                <View key={tx._id} style={styles.item}>
                  <View style={styles.timelineCol}>
                    {!isFirst && <View style={styles.connectorTop} />}
                    {!isLast && <View style={styles.connectorBottom} />}
                    <View style={[styles.badge, { backgroundColor: bg }]}>
                      <Ionicons
                        name={iconFor(tx.reason)}
                        size={scale(17)}
                        color={fg}
                      />
                    </View>
                  </View>

                  <View style={styles.body}>
                    <View style={{ flex: 1, marginRight: scale(8) }}>
                      <Text style={styles.title} numberOfLines={1}>
                        {describe(tx, t)}
                      </Text>
                      <Text style={styles.date}>
                        {formatRelative(tx.createdAt, t)}
                      </Text>
                    </View>

                    <View
                      style={[
                        styles.pill,
                        earn ? styles.pillEarn : styles.pillSpend,
                      ]}
                    >
                      <Ionicons
                        name={earn ? "arrow-up" : "arrow-down"}
                        size={scale(11)}
                        color={fg}
                      />
                      <Text style={[styles.pillText, { color: fg }]}>
                        {earn ? "+" : ""}
                        {tx.points.toLocaleString()}
                      </Text>
                    </View>
                  </View>
                </View>
              );
            })}

            {(canShowMore || expanded) && (
              <TouchableOpacity
                style={styles.moreBtn}
                activeOpacity={0.7}
                onPress={() =>
                  setVisible((v) =>
                    canShowMore ? Math.min(count, v + PAGE) : INITIAL_VISIBLE,
                  )
                }
              >
                <Text style={styles.moreText}>
                  {canShowMore ? t("loyalty.showMore") : t("loyalty.showLess")}
                </Text>
                <Ionicons
                  name={canShowMore ? "chevron-down" : "chevron-up"}
                  size={scale(14)}
                  color={COLORS.DARK_RED}
                />
              </TouchableOpacity>
            )}
          </>
        )}
      </View>
    </View>
  );
}
