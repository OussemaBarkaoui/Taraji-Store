import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Animated, RefreshControl, ScrollView, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useQueryClient } from "@tanstack/react-query";
import { verticalScale } from "@/shared/utils/responsive";
import { showToast } from "@/shared/components/Toast";
import { OrderHeader } from "@/features/order/components/OrderHeader";
import { OrderTabs, type OrderTabKey } from "@/features/order/components/OrderTabs";

const TAB_KEYS: OrderTabKey[] = ["rewards", "ranking", "orders"];
const isTabKey = (v: unknown): v is OrderTabKey =>
  typeof v === "string" && (TAB_KEYS as string[]).includes(v);
import { Leaderboard } from "@/features/order/components/Leaderboard";
import { RecentOrders } from "@/features/order/components/RecentOrders";
import { orderKeys } from "@/features/order/hooks/useOrders";
import { PointsHeader } from "@/features/loyalty/components/PointsHeader";
import { PointsHistory } from "@/features/loyalty/components/PointsHistory";
import { SeasonClosedCard } from "@/features/loyalty/components/SeasonClosedCard";
import {
  useLoyaltyHistory,
  useLoyaltyMe,
  useRefreshAllLoyalty,
  useSeason,
} from "@/features/loyalty/hooks/useLoyalty";
import { seasonStatus } from "@/features/loyalty/data/seasonConstants";
import { orderScreenStyles as styles } from "./OrderScreen.styles";

export default function OrderScreen() {
  const { t } = useTranslation();
  const [refreshing, setRefreshing] = useState(false);
  // The bottom tab is called "Orders", so land on My Orders — that's what a
  // user expects to see first. Rewards/Ranking are one tap away. A `tab` route
  // param (e.g. from a loyalty notification tap) can deep-link to a sub-tab.
  const { tab: tabParam } = useLocalSearchParams<{ tab?: string }>();
  const [activeTab, setActiveTab] = useState<OrderTabKey>(
    isTabKey(tabParam) ? tabParam : "orders",
  );

  // The bottom tab often stays mounted, so a notification tap that re-navigates
  // here with a new `tab` param must switch the sub-tab reactively.
  useEffect(() => {
    if (isTabKey(tabParam)) setActiveTab(tabParam);
  }, [tabParam]);
  const refreshAll = useRefreshAllLoyalty();
  const queryClient = useQueryClient();

  // Surface a single error toast per screen mount, regardless of which
  // background query failed. Avoids spamming when several queries fail
  // together (e.g. offline). Reset by remounting the screen.
  const errorToastShownRef = useRef(false);

  // Only watch errors for queries OrderScreen actually owns.
  // Leaderboard + myRank are managed inside <Leaderboard /> with its own
  // period state — React Query dedupes by key so re-subscribing here
  // would just leak a stale "monthly" subscription when the user switches.
  const meQuery = useLoyaltyMe();
  const historyQuery = useLoyaltyHistory();
  const { data: season } = useSeason();
  // Once a season is fully over (past the redemption grace window) the Rewards
  // tab collapses to a single "full time" notice — no points card, no history.
  const seasonClosed = seasonStatus(season) === "closed";

  const anyError = meQuery.error || historyQuery.error;

  useEffect(() => {
    if (anyError && !errorToastShownRef.current) {
      errorToastShownRef.current = true;
      showToast({
        kind: "error",
        title: t("orders.loadRewardsFailed"),
        message: t("orders.pullToRetry"),
      });
    }
  }, [anyError]);

  // Fade content in on each tab switch so the swap feels intentional.
  const fade = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    fade.setValue(0);
    Animated.timing(fade, {
      toValue: 1,
      duration: 220,
      useNativeDriver: true,
    }).start();
  }, [activeTab, fade]);

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      errorToastShownRef.current = false;
      await Promise.all([
        refreshAll(),
        queryClient.invalidateQueries({ queryKey: orderKeys.all }),
      ]);
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <View style={styles.screen}>
      <OrderHeader />

      <View style={styles.tabsWrap}>
        <OrderTabs value={activeTab} onChange={setActiveTab} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <Animated.View style={{ opacity: fade }}>
          {activeTab === "rewards" &&
            (seasonClosed ? (
              <SeasonClosedCard />
            ) : (
              <>
                <PointsHeader />
                <PointsHistory />
              </>
            ))}

          {activeTab === "ranking" && <Leaderboard />}

          {activeTab === "orders" && <RecentOrders standalone />}
        </Animated.View>

        {/* Clear the bottom tab bar with breathing room. */}
        <View style={{ height: verticalScale(140) }} />
      </ScrollView>
    </View>
  );
}
