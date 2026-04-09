import { ScrollView, View } from "react-native";
import { verticalScale } from "@/shared/utils/responsive";
import { OrderHeader } from "@/features/order/components/OrderHeader";
import { Leaderboard } from "@/features/order/components/Leaderboard";
import { RecentOrders } from "@/features/order/components/RecentOrders";
import { orderScreenStyles as styles } from "./OrderScreen.styles";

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

