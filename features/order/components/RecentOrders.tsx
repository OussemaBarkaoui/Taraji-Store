import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { COLORS, TRANSACTIONS } from "@/features/order/data/OrderConstants";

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

const styles = StyleSheet.create({
  section: { marginTop: verticalScale(22), paddingHorizontal: scale(20) },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: verticalScale(12) },
  sectionTitle: { fontSize: scale(18), fontWeight: "700", color: COLORS.TEXT },
  sectionSubtitle: { fontSize: scale(11), color: COLORS.MUTED, marginTop: verticalScale(2) },
  seeAll: { fontSize: scale(13), fontWeight: "600", color: COLORS.GOLD },

  txCard: { backgroundColor: COLORS.WHITE, borderRadius: scale(16), overflow: "hidden", elevation: 2, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 4 },
  txRow: { flexDirection: "row", alignItems: "center", paddingVertical: verticalScale(12), paddingHorizontal: scale(14) },
  txBorder: { borderBottomWidth: 1, borderBottomColor: "#f0f0f0" },
  txIcon: { width: scale(40), height: scale(40), borderRadius: scale(10), alignItems: "center", justifyContent: "center", marginRight: scale(12) },
  txInfo: { flex: 1 },
  txTitle: { fontSize: scale(13), fontWeight: "600", color: COLORS.TEXT },
  txDesc: { fontSize: scale(11), color: COLORS.MUTED, marginTop: verticalScale(2) },
  txRight: { alignItems: "flex-end" },
  txAmt: { fontSize: scale(13), fontWeight: "700" },
  txDate: { fontSize: scale(10), color: COLORS.MUTED, marginTop: verticalScale(2) },
});
