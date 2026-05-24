import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";

const TEXT = "#1a1a1a";
const MUTED = "#888";
const GOLD = "#f9b418";
const RED = "#9b1917";

export const addressesStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f6f6f6" },

  header: {
    backgroundColor: "#0f0f0f",
    paddingTop: verticalScale(52),
    paddingBottom: verticalScale(18),
    paddingHorizontal: scale(20),
    borderBottomLeftRadius: scale(24),
    borderBottomRightRadius: scale(24),
    flexDirection: "row",
    alignItems: "center",
    gap: scale(12),
  },
  backButton: {
    width: scale(36),
    height: scale(36),
    borderRadius: scale(18),
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: { fontSize: scale(18), fontWeight: "800", color: "#fff" },

  scroll: { padding: scale(16), paddingBottom: verticalScale(120) },

  card: {
    backgroundColor: "#fff",
    borderRadius: scale(14),
    padding: scale(16),
    marginBottom: verticalScale(12),
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  cardTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: verticalScale(8),
  },
  labelChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(5),
  },
  labelText: { fontSize: scale(14), fontWeight: "800", color: TEXT },
  defaultBadge: {
    backgroundColor: "rgba(46,125,50,0.12)",
    paddingHorizontal: scale(8),
    paddingVertical: verticalScale(2),
    borderRadius: scale(8),
  },
  defaultBadgeText: {
    fontSize: scale(10),
    fontWeight: "800",
    color: "#2e7d32",
    letterSpacing: 0.4,
    textTransform: "uppercase",
  },
  name: { fontSize: scale(13), fontWeight: "700", color: TEXT },
  line: {
    fontSize: scale(12),
    color: MUTED,
    marginTop: verticalScale(2),
  },

  cardActions: {
    flexDirection: "row",
    gap: scale(10),
    marginTop: verticalScale(12),
  },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(5),
    paddingVertical: verticalScale(7),
    paddingHorizontal: scale(12),
    borderRadius: scale(9),
    borderWidth: 1,
    borderColor: "#e3e3e3",
  },
  actionBtnText: { fontSize: scale(12), fontWeight: "700", color: TEXT },
  deleteBtnText: { color: RED },
  setDefaultText: { color: GOLD },

  addBtn: {
    position: "absolute",
    left: scale(16),
    right: scale(16),
    bottom: verticalScale(24),
    backgroundColor: GOLD,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: scale(8),
    paddingVertical: verticalScale(15),
    borderRadius: scale(14),
    elevation: 4,
  },
  addBtnText: { fontSize: scale(15), fontWeight: "800", color: RED },

  /* states */
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: scale(40),
  },
  emptyTitle: {
    fontSize: scale(16),
    fontWeight: "700",
    color: TEXT,
    marginTop: verticalScale(12),
  },
  emptySub: {
    fontSize: scale(13),
    color: MUTED,
    marginTop: verticalScale(4),
    textAlign: "center",
  },

  /* modal */
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "flex-end",
  },
  modalSheet: {
    backgroundColor: "#fff",
    borderTopLeftRadius: scale(22),
    borderTopRightRadius: scale(22),
    maxHeight: "90%",
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(18),
    paddingBottom: verticalScale(12),
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  modalTitle: { fontSize: scale(17), fontWeight: "800", color: TEXT },
  modalBody: { padding: scale(20) },

  fieldLabel: {
    fontSize: scale(12),
    fontWeight: "700",
    color: MUTED,
    marginBottom: verticalScale(6),
    marginTop: verticalScale(12),
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: scale(10),
    paddingHorizontal: scale(14),
    paddingVertical: verticalScale(11),
    fontSize: scale(14),
    color: TEXT,
  },
  inputError: {
    borderColor: "#c0392b",
  },
  fieldError: {
    fontSize: scale(11),
    color: "#c0392b",
    fontWeight: "600",
    marginTop: verticalScale(5),
  },
  rowFields: { flexDirection: "row", gap: scale(12) },
  flex1: { flex: 1 },

  defaultToggle: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: verticalScale(18),
  },
  toggleLabel: { fontSize: scale(14), fontWeight: "600", color: TEXT },
  switch: {
    width: scale(46),
    height: scale(28),
    borderRadius: scale(14),
    backgroundColor: "#ddd",
    padding: scale(3),
    justifyContent: "center",
  },
  switchOn: { backgroundColor: "#2e7d32" },
  switchThumb: {
    width: scale(22),
    height: scale(22),
    borderRadius: scale(11),
    backgroundColor: "#fff",
  },
  switchThumbOn: { alignSelf: "flex-end" },

  saveBtn: {
    backgroundColor: GOLD,
    paddingVertical: verticalScale(15),
    borderRadius: scale(14),
    alignItems: "center",
    marginTop: verticalScale(24),
  },
  saveBtnDisabled: { opacity: 0.5 },
  saveBtnText: { fontSize: scale(15), fontWeight: "800", color: RED },
});
