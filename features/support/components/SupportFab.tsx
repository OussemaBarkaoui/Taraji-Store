import { useState } from "react";
import {
  Image,
  Modal,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { usePathname } from "expo-router";
import * as Haptics from "expo-haptics";
import { scale, verticalScale } from "@/shared/utils/responsive";
import SupportChatPanel from "./SupportChatPanel";

const WLIDHA = require("@/assets/Wlidha.png");

/**
 * App-wide floating chatbot button. Tapping it opens the support chat in a
 * bottom-sheet popup (same conversation UI as the /support screen). Mounted
 * once in the tabs layout so it floats above every tab, clear of the tab bar.
 */
export default function SupportFab() {
  const insets = useSafeAreaInsets();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setOpen(true);
  };

  // Hidden on the cart — it would sit over the checkout CTA. (Bug #8)
  if (pathname?.endsWith("/cart")) return null;

  return (
    <>
      {/* ── Floating button — sits above the floating tab bar pill ── */}
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={handleOpen}
        style={[styles.fab, { bottom: insets.bottom + verticalScale(88) }]}
      >
        <Image source={WLIDHA} style={styles.avatar} resizeMode="contain" />
      </TouchableOpacity>

      {/* ── Chat popup ── */}
      <Modal
        visible={open}
        transparent
        animationType="slide"
        statusBarTranslucent
        onRequestClose={() => setOpen(false)}
      >
        <View style={styles.modalRoot}>
          {/* Tap outside the sheet to dismiss */}
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={() => setOpen(false)}
          />
          <View style={[styles.sheet, { paddingBottom: insets.bottom }]}>
            <SupportChatPanel
              onClose={() => setOpen(false)}
              closeIcon="chevron-down"
              sheet
              active={open}
            />
          </View>
        </View>
      </Modal>
    </>
  );
}

const FAB_SIZE = scale(64);

const styles = StyleSheet.create({
  fab: {
    position: "absolute",
    right: scale(16),
    zIndex: 50,
    elevation: 12,
    // Soft shadow so the icon reads against light/dark backgrounds.
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },
  avatar: {
    width: FAB_SIZE,
    height: FAB_SIZE,
  },
  modalRoot: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  sheet: {
    height: "90%",
    backgroundColor: "#f6f6f6",
    borderTopLeftRadius: scale(22),
    borderTopRightRadius: scale(22),
    overflow: "hidden",
  },
});
