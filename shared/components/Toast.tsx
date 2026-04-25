import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";
import { create } from "zustand";
import { scale, verticalScale } from "@/shared/utils/responsive";

// ─────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────

export type ToastKind = "error" | "success" | "info" | "warning";

export type ToastOptions = {
  kind: ToastKind;
  title: string;
  message?: string;
  icon?: string;
  durationMs?: number;
};

type ToastItem = ToastOptions & { id: number };

// ─────────────────────────────────────────────────────────
// Store
// ─────────────────────────────────────────────────────────

type ToastStore = {
  toasts: ToastItem[];
  show: (opts: ToastOptions) => void;
  dismiss: (id: number) => void;
};

let nextId = 1;

export const useToastStore = create<ToastStore>((set) => ({
  toasts: [],
  show: (opts) =>
    set((state) => ({ toasts: [...state.toasts, { ...opts, id: nextId++ }] })),
  dismiss: (id) =>
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}));

/** Imperative API — usable from anywhere (e.g. interceptors). */
export const showToast = (opts: ToastOptions) => useToastStore.getState().show(opts);

// ─────────────────────────────────────────────────────────
// Visual config
// ─────────────────────────────────────────────────────────

const PALETTE: Record<
  ToastKind,
  { bg: string; border: string; iconName: keyof typeof Ionicons.glyphMap; iconColor: string }
> = {
  success: { bg: "#0f2a18", border: "#2ecc71", iconName: "checkmark-circle", iconColor: "#2ecc71" },
  error:   { bg: "#2a0f0f", border: "#e74c3c", iconName: "alert-circle",     iconColor: "#e74c3c" },
  warning: { bg: "#2a200a", border: "#f9b418", iconName: "warning",          iconColor: "#f9b418" },
  info:    { bg: "#0f1d2a", border: "#3498db", iconName: "information-circle", iconColor: "#3498db" },
};

// ─────────────────────────────────────────────────────────
// Single toast row
// ─────────────────────────────────────────────────────────

function ToastRow({ toast }: { toast: ToastItem }) {
  const dismiss = useToastStore((s) => s.dismiss);
  const translateY = useRef(new Animated.Value(-30)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const palette = PALETTE[toast.kind];
  const duration = toast.durationMs ?? (toast.kind === "error" ? 5000 : 3000);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: 0,
        duration: 220,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: -30,
          duration: 180,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 180,
          useNativeDriver: true,
        }),
      ]).start(() => dismiss(toast.id));
    }, duration);

    return () => clearTimeout(timer);
  }, [toast.id, dismiss, translateY, opacity, duration]);

  return (
    <Animated.View
      style={[
        styles.toast,
        { backgroundColor: palette.bg, borderLeftColor: palette.border, transform: [{ translateY }], opacity },
      ]}
    >
      <Pressable style={styles.row} onPress={() => dismiss(toast.id)}>
        {toast.icon ? (
          <Text style={styles.emoji}>{toast.icon}</Text>
        ) : (
          <Ionicons name={palette.iconName} size={scale(22)} color={palette.iconColor} />
        )}
        <View style={styles.textCol}>
          <Text style={styles.title}>{toast.title}</Text>
          {toast.message ? <Text style={styles.message}>{toast.message}</Text> : null}
        </View>
        <Ionicons name="close" size={scale(16)} color="rgba(255,255,255,0.4)" />
      </Pressable>
    </Animated.View>
  );
}

// ─────────────────────────────────────────────────────────
// Host — render once at the app root
// ─────────────────────────────────────────────────────────

export default function ToastHost() {
  const toasts = useToastStore((s) => s.toasts);

  if (toasts.length === 0) return null;

  return (
    <View pointerEvents="box-none" style={styles.host}>
      {toasts.map((t) => (
        <ToastRow key={t.id} toast={t} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  host: {
    position: "absolute",
    top: verticalScale(50),
    left: scale(16),
    right: scale(16),
    zIndex: 9999,
    elevation: 9999,
    gap: verticalScale(8),
  },
  toast: {
    borderLeftWidth: 4,
    borderRadius: scale(12),
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(14),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(12),
  },
  emoji: {
    fontSize: scale(22),
  },
  textCol: {
    flex: 1,
  },
  title: {
    color: "#fff",
    fontWeight: "700",
    fontSize: scale(14),
  },
  message: {
    color: "rgba(255,255,255,0.75)",
    fontSize: scale(12),
    marginTop: verticalScale(2),
  },
});
