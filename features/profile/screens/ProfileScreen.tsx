import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { scale } from "@/shared/utils/responsive";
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
import { ProfileHeader } from "@/features/profile/components/ProfileHeader";
import { ProfileStats } from "@/features/profile/components/ProfileStats";
import { ProfileMenu, MenuItem } from "@/features/profile/components/ProfileMenu";
import { profileScreenStyles as styles } from "./ProfileScreen.styles";

const USER = {
  firstName: "Oussema",
  lastName: "Barkaoui",
  email: "oussema.barkaoui@taraji.tn",
  phone: "+216 55 123 456",
  memberSince: "Jan 2024",
  avatar: null as string | null,
};


export default function ProfileScreen() {
  const router = useRouter();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const { cartItems } = useCart();
  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Live profile stats
  const { favorites } = useFavorites();
  const { data: orders } = useOrders();
  const { data: loyalty } = useLoyaltyMe();

  const stats = [
    { label: "Orders", value: String(orders?.length ?? 0) },
    { label: "Favorites", value: String(favorites.length) },
    {
      label: "Points",
      value: (loyalty?.balance ?? 0).toLocaleString(),
    },
  ];

  const navigateToCart = () => {
    router.push("/(tabs)/cart");
  };

  const navigateToMyOrders = () => {
    router.push("/orders");
  };

  const navigateToAddresses = () => {
    router.push("/addresses");
  };

  const { mutate: logoutMutate } = useLogout();
  const { mutateAsync: deleteAccount, isPending: deleting } = useDeleteAccount();
  const currentUser = useCurrentUser();
  useMe(); // sync full user document (phone, addresses, createdAt...) into Zustand

  const handleDeleteAccount = async () => {
    const ok = await showConfirm({
      title: "Delete Account",
      message:
        "This action is permanent and cannot be undone. All your data, orders, and preferences will be permanently deleted.\n\nAre you sure you want to continue?",
      confirmText: "Delete My Account",
      tone: "danger",
    });
    if (!ok || deleting) return;
    try {
      await deleteAccount();
      await showAlert({
        title: "Account deleted",
        message: "Your account and data have been permanently removed.",
        tone: "success",
      });
      router.replace("/auth/login");
    } catch (err) {
      showAlert({
        title: "Couldn't delete account",
        message:
          err instanceof ApiError
            ? err.message
            : "Something went wrong. Please try again or contact support.",
        tone: "warning",
      });
    }
  };

  const handleLogout = async () => {
    const ok = await showConfirm({
      title: "Log Out",
      message: "Are you sure you want to log out?",
      confirmText: "Log Out",
      tone: "danger",
    });
    if (!ok) return;
    logoutMutate(undefined, {
      onSettled: () => router.replace("/auth/login"),
    });
  };

  const menuSections: { title: string; items: MenuItem[] }[] = [
    {
      title: "My Account",
      items: [
        {
          icon: "receipt-outline",
          label: "My Orders",
          subtitle: "Track & manage your orders",
          onPress: navigateToMyOrders,
        },
        {
          icon: "location-outline",
          label: "Shipping Addresses",
          subtitle: "Manage delivery addresses",
          onPress: navigateToAddresses,
        },
        {
          icon: "card-outline",
          label: "Payment Methods",
          subtitle: "Cards & saved payments",
          onPress: () => {},
        },
      ],
    },
    {
      title: "Preferences",
      items: [
        {
          icon: "notifications-outline",
          label: "Notifications",
          subtitle: notificationsEnabled ? "Enabled" : "Disabled",
          onPress: () => setNotificationsEnabled((prev) => !prev),
        },
        {
          icon: "language-outline",
          label: "Language",
          subtitle: "English",
          onPress: () => {},
        },
      ],
    },
    {
      title: "Support",
      items: [
        {
          icon: "help-circle-outline",
          label: "Help & Support",
          subtitle: "FAQs, contact us",
          onPress: () => {},
        },
        {
          icon: "shield-checkmark-outline",
          label: "Privacy Policy",
          subtitle: "Data & security",
          onPress: () => {},
        },
        {
          icon: "information-circle-outline",
          label: "About TarajiMobile",
          subtitle: "Version 1.0.0",
          onPress: () => {},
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
                  ? new Date(currentUser.createdAt).toLocaleString("en-US", {
                      month: "short",
                      year: "numeric",
                    })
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
        <Ionicons name="log-out-outline" size={scale(20)} color="#C8102E" />
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.deleteButton}
        activeOpacity={0.8}
        disabled={deleting}
        onPress={handleDeleteAccount}
      >
        <Ionicons name="trash-outline" size={scale(18)} color="#999" />
        <Text style={styles.deleteText}>
          {deleting ? "Deleting…" : "Delete My Account"}
        </Text>
      </TouchableOpacity>

      <View style={styles.bottomSpacer} />
    </ScrollView>
  );
}
