import { ScrollView, StyleSheet, View } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { OrderHeader } from "@/features/order/components/OrderHeader";
import { Leaderboard } from "@/features/order/components/Leaderboard";
import { RecentOrders } from "@/features/order/components/RecentOrders";
import { COLORS } from "@/features/order/data/OrderConstants";

export default function OrderScreen() {
  return (
    <View style={styles.screen}>
      <OrderHeader />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <Leaderboard />
        <RecentOrders />
        <View style={{ height: verticalScale(100) }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.BG },
  scroll: { paddingTop: verticalScale(14) },
});
