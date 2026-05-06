import { useEffect, useRef, useState } from "react";
import { RefreshControl, ScrollView, View } from "react-native";
import { verticalScale } from "@/shared/utils/responsive";
import { showToast } from "@/shared/components/Toast";
import { OrderHeader } from "@/features/order/components/OrderHeader";
import { Leaderboard } from "@/features/order/components/Leaderboard";
import { RecentOrders } from "@/features/order/components/RecentOrders";
import { PointsHeader } from "@/features/loyalty/components/PointsHeader";
import { PointsHistory } from "@/features/loyalty/components/PointsHistory";
import {
  useLoyaltyHistory,
  useLoyaltyMe,
  useRefreshAllLoyalty,
} from "@/features/loyalty/hooks/useLoyalty";
import { orderScreenStyles as styles } from "./OrderScreen.styles";

export default function OrderScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const refreshAll = useRefreshAllLoyalty();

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

  const anyError = meQuery.error || historyQuery.error;

  useEffect(() => {
    if (anyError && !errorToastShownRef.current) {
      errorToastShownRef.current = true;
      showToast({
        kind: "error",
        title: "Couldn't load leaderboard",
        message: "Pull down to retry.",
      });
    }
  }, [anyError]);

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      errorToastShownRef.current = false;
      await refreshAll();
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <View style={styles.screen}>
      <OrderHeader />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <PointsHeader />
        <Leaderboard />
        <PointsHistory />
        <RecentOrders />
        {/* Clear the bottom tab bar with breathing room. */}
        <View style={{ height: verticalScale(140) }} />
      </ScrollView>
    </View>
  );
}
