import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Linking,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { showAlert, showConfirm } from "@/shared/components/ConfirmDialog";
import { ApiError } from "@/features/auth/api/client";
import { useCart } from "@/features/cart/context/CartContext";
import {
  useCurrentUser,
  useDeleteAccount,
  useLogout,
  useMe,
} from "@/features/auth/hooks/useAuth";
import { useFavorites } from "@/features/favorites/context/FavoritesContext";
import { useOrders } from "@/features/order/hooks/useOrders";
import { useLoyaltyMe } from "@/features/loyalty/hooks/useLoyalty";
import { useLanguage } from "@/shared/i18n/languageStore";
import type { Lang } from "@/shared/i18n";
import { ProfileHeader } from "@/features/profile/components/ProfileHeader";
import { ProfileStats } from "@/features/profile/components/ProfileStats";
import { ProfileMenu, MenuItem } from "@/features/profile/components/ProfileMenu";
import { profileScreenStyles as styles } from "./ProfileScreen.styles";

// Neutral fallback shown only in the brief window before the real user
// document loads — no fake personal data.
const USER = {
  firstName: "Taraji",
  lastName: "Fan",
  email: "",
  phone: "",
  memberSince: "",
  avatar: null as string | null,
};

export default function ProfileScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const { lang, setLang } = useLanguage();
  const [langModal, setLangModal] = useState(false);
  const { cartItems } = useCart();
  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Live profile stats
  const { favorites } = useFavorites();
  const { data: orders } = useOrders();
  const { data: loyalty } = useLoyaltyMe();

  const stats = [
    { label: t("profile.statsOrders"), value: String(orders?.length ?? 0) },
    { label: t("profile.statsFavorites"), value: String(favorites.length) },
    {
      label: t("profile.statsPoints"),
      value: (loyalty?.balance ?? 0).toLocaleString(),
    },
  ];

  const navigateToCart = () => router.push("/(tabs)/cart");
  const navigateToMyOrders = () => router.push("/orders");
  const navigateToAddresses = () => router.push("/addresses");
  const navigateToSupport = () => router.push("/support");

  const { mutate: logoutMutate } = useLogout();
  const { mutateAsync: deleteAccount, isPending: deleting } = useDeleteAccount();
  const currentUser = useCurrentUser();
  useMe(); // sync full user document into Zustand

  const handleDeleteAccount = async () => {
    const ok = await showConfirm({
      title: t("profile.deleteTitle"),
      message: t("profile.deleteConfirm"),
      confirmText: t("profile.deleteAccount"),
      tone: "danger",
    });
    if (!ok || deleting) return;
    try {
      await deleteAccount();
      await showAlert({
        title: t("profile.deleted"),
        message: t("profile.deletedMsg"),
        tone: "success",
      });
      router.replace("/auth/login");
    } catch (err) {
      showAlert({
        title: t("profile.deleteFailed"),
        message:
          err instanceof ApiError ? err.message : t("profile.deleteFailedMsg"),
        tone: "warning",
      });
    }
  };

  const handleLogout = async () => {
    const ok = await showConfirm({
      title: t("profile.logout"),
      message: t("profile.logoutConfirm"),
      confirmText: t("profile.logout"),
      tone: "danger",
    });
    if (!ok) return;
    logoutMutate(undefined, {
      onSettled: () => router.replace("/auth/login"),
    });
  };

  const handleAbout = () => {
    showAlert({ title: "Taraji Store", message: t("profile.aboutMsg") });
  };

  const pickLang = (l: Lang) => {
    setLang(l);
    setLangModal(false);
  };

  const menuSections: { title: string; items: MenuItem[] }[] = [
    {
      title: t("profile.sectionAccount"),
      items: [
        {
          icon: "receipt-outline",
          label: t("profile.myOrders"),
          subtitle: t("profile.myOrdersSub"),
          onPress: navigateToMyOrders,
        },
        {
          icon: "location-outline",
          label: t("profile.addresses"),
          subtitle: t("profile.addressesSub"),
          onPress: navigateToAddresses,
        },
      ],
    },
    {
      title: t("profile.sectionPreferences"),
      items: [
        {
          icon: "language-outline",
          label: t("language.label"),
          subtitle: lang === "fr" ? "Français" : "English",
          onPress: () => setLangModal(true),
        },
        {
          icon: "notifications-outline",
          label: t("profile.notifications"),
          subtitle: t("profile.notificationsSub"),
          onPress: () => Linking.openSettings(),
        },
      ],
    },
    {
      title: t("profile.sectionAbout"),
      items: [
        {
          icon: "chatbubbles-outline",
          label: t("support.menuLabel"),
          subtitle: t("support.menuSub"),
          onPress: navigateToSupport,
        },
        {
          icon: "information-circle-outline",
          label: t("profile.about"),
          subtitle: t("profile.aboutSub"),
          onPress: handleAbout,
        },
      ],
    },
    {
      title: t("legal.section"),
      items: [
        {
          icon: "cube-outline",
          label: t("legal.shipping"),
          subtitle: t("legal.shippingSub"),
          onPress: () => router.push("/legal/shipping"),
        },
        {
          icon: "shield-checkmark-outline",
          label: t("legal.privacy"),
          subtitle: t("legal.privacySub"),
          onPress: () => router.push("/legal/privacy"),
        },
        {
          icon: "document-text-outline",
          label: t("legal.terms"),
          subtitle: t("legal.termsSub"),
          onPress: () => router.push("/legal/terms"),
        },
      ],
    },
  ];

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <ProfileHeader
        user={
          currentUser
            ? {
                firstName: currentUser.firstName ?? "",
                lastName: currentUser.lastName ?? "",
                email: currentUser.email,
                phone: currentUser.phone ?? "",
                memberSince: currentUser.createdAt
                  ? new Date(currentUser.createdAt).toLocaleString(
                      lang === "fr" ? "fr-FR" : "en-US",
                      { month: "short", year: "numeric" },
                    )
                  : "",
                avatar: null,
              }
            : USER
        }
        cartItemCount={cartItemCount}
        onCartPress={navigateToCart}
        onEditPress={() => router.push("/edit-profile")}
      />

      <ProfileStats stats={stats} />

      <ProfileMenu sections={menuSections} />

      <TouchableOpacity
        style={styles.logoutButton}
        activeOpacity={0.8}
        onPress={handleLogout}
      >
        <Ionicons name="log-out-outline" size={scale(20)} color="#9b1917" />
        <Text style={styles.logoutText}>{t("profile.logout")}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.deleteButton}
        activeOpacity={0.8}
        disabled={deleting}
        onPress={handleDeleteAccount}
      >
        <Ionicons name="trash-outline" size={scale(18)} color="#999" />
        <Text style={styles.deleteText}>
          {deleting ? t("profile.deleting") : t("profile.deleteAccount")}
        </Text>
      </TouchableOpacity>

      <View style={styles.bottomSpacer} />

      {/* Language picker */}
      <Modal
        visible={langModal}
        transparent
        animationType="fade"
        onRequestClose={() => setLangModal(false)}
      >
        <Pressable style={lm.overlay} onPress={() => setLangModal(false)}>
          <Pressable style={lm.sheet}>
            <Text style={lm.title}>{t("language.title")}</Text>
            {(["en", "fr"] as Lang[]).map((l) => {
              const active = lang === l;
              return (
                <TouchableOpacity
                  key={l}
                  style={[lm.option, active && lm.optionActive]}
                  onPress={() => pickLang(l)}
                  activeOpacity={0.8}
                >
                  <Text style={[lm.optionText, active && lm.optionTextActive]}>
                    {l === "fr" ? t("language.french") : t("language.english")}
                  </Text>
                  {active && (
                    <Ionicons name="checkmark-circle" size={scale(20)} color="#9b1917" />
                  )}
                </TouchableOpacity>
              );
            })}
          </Pressable>
        </Pressable>
      </Modal>
    </ScrollView>
  );
}

const lm = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: "#fff",
    borderTopLeftRadius: scale(20),
    borderTopRightRadius: scale(20),
    padding: scale(20),
    paddingBottom: verticalScale(34),
  },
  title: {
    fontSize: scale(16),
    fontWeight: "800",
    color: "#1a1a1a",
    marginBottom: verticalScale(14),
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: verticalScale(14),
    paddingHorizontal: scale(14),
    borderRadius: scale(12),
    borderWidth: 1,
    borderColor: "#eee",
    marginBottom: verticalScale(10),
  },
  optionActive: { borderColor: "#9b1917", backgroundColor: "rgba(155,25,23,0.05)" },
  optionText: { fontSize: scale(14), fontWeight: "600", color: "#444" },
  optionTextActive: { color: "#9b1917", fontWeight: "800" },
});
