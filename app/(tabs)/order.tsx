import { ScrollView, StyleSheet, View } from "react-native";
import { scale, verticalScale } from "../../lib/responsive";
import { OrderHeader } from "../../components/orderComponents/OrderHeader";
import { Leaderboard } from "../../components/orderComponents/Leaderboard";
import { RecentOrders } from "../../components/orderComponents/RecentOrders";
import { COLORS } from "../../lib/data/OrderConstants";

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
