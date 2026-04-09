import { Ionicons } from "@expo/vector-icons";
import { Image, Text, TouchableOpacity, View } from "react-native";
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
  onSettingsPress?: () => void;
  onCartPress: () => void;
};

export function ProfileHeader({
  user,
  cartItemCount,
  onSettingsPress,
  onCartPress,
}: ProfileHeaderProps) {
  const initials = `${user.firstName[0]}${user.lastName[0]}`;

  return (
    <View style={styles.header}>
      <View style={styles.headerTop}>
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.settingsBtn} onPress={onSettingsPress}>
            <Ionicons name="settings-outline" size={scale(22)} color="#fff" />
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
        {user.avatar ? (
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarInitials}>{initials}</Text>
          </View>
        )}
        <TouchableOpacity style={styles.editAvatarBtn}>
          <Ionicons name="camera" size={scale(14)} color="#fff" />
        </TouchableOpacity>
      </View>

      <Text style={styles.userName}>
        {user.firstName} {user.lastName}
      </Text>
      <Text style={styles.userEmail}>{user.email}</Text>
      <Text style={styles.memberBadge}>
        Member since {user.memberSince}
      </Text>
    </View>
  );
}
