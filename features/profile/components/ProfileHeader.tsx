import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { Text, TouchableOpacity, View } from "react-native";
import { scale } from "@/shared/utils/responsive";
import { profileHeaderStyles as styles } from "./ProfileHeader.styles";

type User = {
  firstName: string;
  lastName: string;
  email: string;
  memberSince: string;
  avatar: string | null;
};

type ProfileHeaderProps = {
  user: User;
  cartItemCount: number;
  onCartPress: () => void;
  onEditPress: () => void;
};

export function ProfileHeader({
  user,
  cartItemCount,
  onCartPress,
  onEditPress,
}: ProfileHeaderProps) {
  const { t } = useTranslation();
  const initials = `${user.firstName[0]}${user.lastName[0]}`;

  return (
    <View style={styles.header}>
      <View style={styles.headerTop}>
        <Text style={styles.headerTitle}>{t("profile.title")}</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={[styles.settingsBtn, { marginRight: scale(10) }]}
            onPress={onEditPress}
          >
            <Ionicons name="create-outline" size={scale(22)} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingsBtn} onPress={onCartPress}>
            <Ionicons name="cart-outline" size={scale(22)} color="#fff" />
            {cartItemCount > 0 && (
              <View style={styles.cartDot}>
                <Text style={styles.cartDotText}>{cartItemCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.avatarSection}>
        <View style={styles.avatarPlaceholder}>
          <Text style={styles.avatarInitials}>{initials}</Text>
        </View>
      </View>

      <Text style={styles.userName}>
        {user.firstName} {user.lastName}
      </Text>
      <Text style={styles.userEmail}>{user.email}</Text>
      <Text style={styles.memberBadge}>
        {t("profile.memberSince", { date: user.memberSince })}
      </Text>
    </View>
  );
}
