import { Ionicons } from "@expo/vector-icons";
import { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { create } from "zustand";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { GOLD } from "../constants/Colors";

// ─────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────

export type ConfirmTone = "default" | "danger" | "warning" | "success";

export type ConfirmOptions = {
  title: string;
  message?: string | ReactNode;
  confirmText?: string;
  cancelText?: string;
  /** Visual tone — picks icon + confirm-button color. */
  tone?: ConfirmTone;
  /** Override icon name (Ionicons). */
  icon?: keyof typeof Ionicons.glyphMap;
  /** When true, hide the cancel button — alert/notification mode. */
  singleButton?: boolean;
};

type Pending = ConfirmOptions & {
  resolve: (confirmed: boolean) => void;
};

// ─────────────────────────────────────────────────────────
// Store
// ─────────────────────────────────────────────────────────

type ConfirmStore = {
  pending: Pending | null;
  open: (p: Pending) => void;
  close: (confirmed: boolean) => void;
};

export const useConfirmStore = create<ConfirmStore>((set, get) => ({
  pending: null,
  open: (p) => set({ pending: p }),
  close: (confirmed) => {
    const cur = get().pending;
    if (!cur) return;
    cur.resolve(confirmed);
    set({ pending: null });
  },
}));

/** Imperative — `const ok = await showConfirm({ ... })`. */
export const showConfirm = (opts: ConfirmOptions): Promise<boolean> =>
  new Promise((resolve) => {
    useConfirmStore.getState().open({ ...opts, resolve });
  });

/** Single-button notification dialog. Resolves when dismissed. */
export const showAlert = (
  opts: Omit<ConfirmOptions, "singleButton" | "cancelText">,
): Promise<void> =>
  new Promise((resolve) => {
    useConfirmStore.getState().open({
      ...opts,
      singleButton: true,
      resolve: () => resolve(),
    });
  });

// ─────────────────────────────────────────────────────────
// Tone palette
// ─────────────────────────────────────────────────────────

const TONES: Record<
  ConfirmTone,
  {
    iconName: keyof typeof Ionicons.glyphMap;
    iconBg: string;
    iconColor: string;
    confirmBg: string;
    confirmText: string;
  }
> = {
  default: {
    iconName: "help-circle",
    iconBg: "#e3f2fd",
    iconColor: "#1976d2",
    confirmBg: "#1a1a1a",
    confirmText: "#fff",
  },
  danger: {
    iconName: "warning",
    iconBg: "#ffebee",
    iconColor: "#c62828",
    confirmBg: GOLD,
    confirmText: "#c62828",
  },
  warning: {
    iconName: "warning",
    iconBg: "#fff3e0",
    iconColor: "#e65100",
    confirmBg: GOLD,
    confirmText: "#c62828",
  },
  success: {
    iconName: "checkmark-circle",
    iconBg: "#e8f5e9",
    iconColor: "#2e7d32",
    confirmBg: "#2e7d32",
    confirmText: "#fff",
  },
};

// ─────────────────────────────────────────────────────────
// Host — render once at the app root
// ─────────────────────────────────────────────────────────

export default function ConfirmHost() {
  const { t } = useTranslation();
  const pending = useConfirmStore((s) => s.pending);
  const close = useConfirmStore((s) => s.close);

  if (!pending) return null;

  const tone = TONES[pending.tone ?? "default"];
  const iconName = pending.icon ?? tone.iconName;

  return (
    <Modal
      visible
      transparent
      animationType="fade"
      onRequestClose={() => close(false)}
    >
      <View style={styles.overlay}>
        <View style={styles.card}>
          <View style={[styles.iconWrap, { backgroundColor: tone.iconBg }]}>
            <Ionicons name={iconName} size={scale(30)} color={tone.iconColor} />
          </View>

          <Text style={styles.title}>{pending.title}</Text>

          {pending.message ? (
            typeof pending.message === "string" ? (
              <Text style={styles.text}>{pending.message}</Text>
            ) : (
              <View style={{ marginBottom: verticalScale(20) }}>
                {pending.message}
              </View>
            )
          ) : null}

          <View style={styles.btnRow}>
            {!pending.singleButton && (
              <TouchableOpacity
                style={styles.cancelBtn}
                activeOpacity={0.85}
                onPress={() => close(false)}
              >
                <Text style={styles.cancelText}>
                  {pending.cancelText ?? t("common.cancel")}
                </Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity
              style={[styles.confirmBtn, { backgroundColor: tone.confirmBg }]}
              activeOpacity={0.85}
              onPress={() => close(true)}
            >
              <Text style={[styles.confirmText, { color: tone.confirmText }]}>
                {pending.confirmText ??
                  (pending.singleButton ? t("common.ok") : t("common.confirm"))}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    alignItems: "center",
    justifyContent: "center",
    padding: scale(24),
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: scale(20),
    padding: scale(24),
    width: "100%",
    maxWidth: scale(340),
    alignItems: "center",
  },
  iconWrap: {
    width: scale(60),
    height: scale(60),
    borderRadius: scale(30),
    alignItems: "center",
    justifyContent: "center",
    marginBottom: verticalScale(16),
  },
  title: {
    fontSize: scale(18),
    fontWeight: "800",
    color: "#1a1a1a",
    textAlign: "center",
    marginBottom: verticalScale(10),
  },
  text: {
    fontSize: scale(13),
    color: "#666",
    textAlign: "center",
    lineHeight: scale(20),
    marginBottom: verticalScale(20),
  },
  btnRow: {
    flexDirection: "row",
    gap: scale(12),
    width: "100%",
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: verticalScale(14),
    borderRadius: scale(12),
    backgroundColor: "#f0f0f0",
    alignItems: "center",
    justifyContent: "center",
  },
  cancelText: {
    fontSize: scale(14),
    fontWeight: "700",
    color: "#666",
  },
  confirmBtn: {
    flex: 1,
    paddingVertical: verticalScale(14),
    borderRadius: scale(12),
    alignItems: "center",
    justifyContent: "center",
  },
  confirmText: {
    fontSize: scale(14),
    fontWeight: "700",
  },
});
