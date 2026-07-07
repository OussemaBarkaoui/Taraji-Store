import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";

export const notificationsStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f5f5f5" },

  header: {
    backgroundColor: "#111",
    paddingTop: verticalScale(52),
    paddingHorizontal: scale(20),
    paddingBottom: verticalScale(16),
    borderBottomLeftRadius: scale(24),
    borderBottomRightRadius: scale(24),
  },
  headerTop: { flexDirection: "row", alignItems: "center", gap: scale(10) },
  backButton: {
    width: scale(38),
    height: scale(38),
    borderRadius: scale(19),
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: scale(20),
    fontWeight: "800",
    color: "#fff",
    flexShrink: 1,
  },
  unreadBadge: {
    backgroundColor: "#f9b418",
    borderRadius: scale(10),
    paddingHorizontal: scale(7),
    paddingVertical: verticalScale(1),
  },
  unreadBadgeText: {
    fontSize: scale(11),
    fontWeight: "900",
    color: "#1a1a1a",
  },
  headerAction: {
    fontSize: scale(12),
    fontWeight: "700",
    color: "#f9b418",
    flexShrink: 0,
  },

  scroll: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(18),
    paddingBottom: verticalScale(30),
  },

  permWarn: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(10),
    backgroundColor: "#fdecea",
    marginHorizontal: scale(20),
    marginTop: verticalScale(14),
    borderRadius: scale(12),
    padding: scale(12),
    borderWidth: 1,
    borderColor: "#f5c6c2",
  },
  permWarnTitle: {
    fontSize: scale(12.5),
    fontWeight: "800",
    color: "#9b1917",
  },
  permWarnSub: {
    fontSize: scale(11),
    color: "#a3564f",
    marginTop: verticalScale(2),
    lineHeight: scale(15),
  },
  permWarnAction: {
    fontSize: scale(12),
    fontWeight: "800",
    color: "#9b1917",
    textDecorationLine: "underline",
  },

  sectionLabel: {
    fontSize: scale(11),
    fontWeight: "800",
    color: "#999",
    textTransform: "uppercase",
    letterSpacing: 0.6,
    marginBottom: verticalScale(8),
    marginTop: verticalScale(4),
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: scale(16),
    padding: scale(14),
    marginBottom: verticalScale(10),
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  cardUnread: {
    borderLeftWidth: scale(3),
    borderLeftColor: "#f9b418",
    elevation: 2,
    shadowOpacity: 0.08,
  },
  iconWrap: {
    width: scale(44),
    height: scale(44),
    borderRadius: scale(14),
    alignItems: "center",
    justifyContent: "center",
    marginRight: scale(12),
    alignSelf: "flex-start",
  },
  body: { flex: 1 },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(8),
    marginBottom: verticalScale(4),
  },
  typeChip: {
    borderRadius: scale(7),
    paddingHorizontal: scale(7),
    paddingVertical: verticalScale(2),
  },
  typeChipText: {
    fontSize: scale(9),
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  title: {
    fontSize: scale(13),
    fontWeight: "600",
    color: "#444",
  },
  titleUnread: {
    fontWeight: "800",
    color: "#1a1a1a",
  },
  dot: {
    width: scale(8),
    height: scale(8),
    borderRadius: scale(4),
    backgroundColor: "#f9b418",
    marginLeft: "auto",
  },
  message: {
    fontSize: scale(12),
    color: "#777",
    marginTop: verticalScale(3),
    lineHeight: scale(17),
  },
  time: {
    fontSize: scale(10.5),
    color: "#aaa",
  },
  chevron: {
    marginLeft: scale(6),
  },

  clearBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: scale(6),
    paddingVertical: verticalScale(12),
    marginTop: verticalScale(6),
  },
  clearBtnText: {
    fontSize: scale(12),
    fontWeight: "700",
    color: "#888",
  },

  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: scale(40),
    paddingBottom: verticalScale(80),
  },
  emptyIconWrap: {
    width: scale(110),
    height: scale(110),
    borderRadius: scale(55),
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: verticalScale(16),
  },
  emptyTitle: {
    fontSize: scale(16),
    fontWeight: "800",
    color: "#1a1a1a",
  },
  emptySub: {
    fontSize: scale(12.5),
    color: "#999",
    textAlign: "center",
    marginTop: verticalScale(6),
    lineHeight: scale(19),
  },
});
