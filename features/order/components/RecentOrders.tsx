import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { scale } from "@/shared/utils/responsive";
import { COLORS, TRANSACTIONS } from "@/features/order/data/OrderConstants";
import { recentOrdersStyles as styles } from "./RecentOrders.styles";

export function RecentOrders() {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>Recent Orders</Text>
          <Text style={styles.sectionSubtitle}>{TRANSACTIONS.length} transactions</Text>
        </View>
        <TouchableOpacity>
          <Text style={styles.seeAll}>See All</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.txCard}>
        {TRANSACTIONS.map((tx, i) => (
          <View key={tx.id} style={[styles.txRow, i < TRANSACTIONS.length - 1 && styles.txBorder]}>
            <View style={[styles.txIcon, { backgroundColor: tx.type === "credit" ? "rgba(46,125,50,0.1)" : "rgba(200,16,46,0.08)" }]}>
              <Ionicons name={tx.icon} size={scale(17)} color={tx.type === "credit" ? "#2e7d32" : COLORS.RED} />
            </View>
            <View style={styles.txInfo}>
              <Text style={styles.txTitle}>{tx.title}</Text>
              <Text style={styles.txDesc}>{tx.description}</Text>
            </View>
            <View style={styles.txRight}>
              <Text style={[styles.txAmt, { color: tx.type === "credit" ? "#2e7d32" : COLORS.RED }]}>
                {tx.type === "credit" ? "+" : "−"}
                {Math.abs(tx.amount).toFixed(2)} TND
              </Text>
              <Text style={styles.txDate}>{tx.date}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

