import { useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { showAlert } from "@/shared/components/ConfirmDialog";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { scale } from "@/shared/utils/responsive";
import { GOLD } from "@/shared/constants/Colors";
import {
  useCurrentUser,
  useEditProfile,
} from "@/features/auth/hooks/useAuth";
import type { EditProfilePayload } from "@/features/auth/types/auth";
import PasswordStrengthMeter from "@/features/auth/components/PasswordStrengthMeter";
import { editProfileStyles as s } from "./EditProfileScreen.styles";

export default function EditProfileScreen() {
  const router = useRouter();
  const currentUser = useCurrentUser();
  const { mutate: editProfile, isPending } = useEditProfile();

  const [firstName, setFirstName] = useState(currentUser?.firstName ?? "");
  const [lastName, setLastName] = useState(currentUser?.lastName ?? "");
  const [email, setEmail] = useState(currentUser?.email ?? "");
  const [phone, setPhone] = useState(currentUser?.phone ?? "");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [focusedField, setFocusedField] = useState<string | null>(null);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const initials = `${(firstName[0] ?? "?").toUpperCase()}${(lastName[0] ?? "").toUpperCase()}`;
  const avatar = null as string | null;

  const buildDiffPayload = (): EditProfilePayload => {

    const payload: EditProfilePayload = {};
    
    if (firstName.trim() && firstName !== (currentUser?.firstName ?? ""))
      payload.firstName = firstName.trim();
    if (lastName.trim() && lastName !== (currentUser?.lastName ?? ""))
      payload.lastName = lastName.trim();
    if (email.trim() && email !== (currentUser?.email ?? ""))
      payload.email = email.trim();
    if (phone.trim() !== (currentUser?.phone ?? ""))
      payload.phone = phone.trim();
    if (newPassword) {
      payload.currentPassword = currentPassword;
      payload.newPassword = newPassword;
    }
    return payload;
  };

  const handleSave = () => {
    if (!firstName.trim() || !lastName.trim() || !email.trim()) {
      showAlert({
        title: "Missing fields",
        message: "First name, last name and email are required.",
        tone: "warning",
      });
      return;
    }

    const wantsPasswordChange =
      currentPassword.length > 0 ||
      newPassword.length > 0 ||
      confirmPassword.length > 0;

    if (wantsPasswordChange) {
      if (!currentPassword || !newPassword || !confirmPassword) {
        showAlert({
          title: "Incomplete password",
          message: "Fill all three password fields or leave them all empty.",
          tone: "warning",
        });
        return;
      }
      if (newPassword !== confirmPassword) {
        showAlert({
          title: "Mismatch",
          message: "New password and confirmation do not match.",
          tone: "warning",
        });
        return;
      }
      if (newPassword.length < 8) {
        showAlert({
          title: "Weak password",
          message: "New password must be at least 8 characters.",
          tone: "warning",
        });
        return;
      }
    }

    const payload = buildDiffPayload();
    if (Object.keys(payload).length === 0) {
      showAlert({
        title: "Nothing to update",
        message: "You haven't changed anything yet.",
        tone: "warning",
      });
      return;
    }

    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    editProfile(payload, {
      onSuccess: async () => {
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        await showAlert({
          title: "Saved",
          message: "Your profile has been updated.",
          tone: "success",
        });
        router.back();
      },
      onError: (err: any) => {
        const message =
          err?.response?.data?.message ||
          err?.message ||
          "Could not update your profile. Please try again.";
        showAlert({
          title: "Update failed",
          message: String(message),
          tone: "danger",
        });
      },
    });
  };

  return (
    <View style={s.screen}>
      {/* Header + Avatar hero */}
      <View style={s.heroSection}>
        <View style={s.headerRow}>
          <TouchableOpacity style={s.backButton} onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={scale(22)} color="#fff" />
          </TouchableOpacity>
          <Text style={s.headerTitle}>Edit Profile</Text>
        </View>

        <View style={s.avatarSection}>
          <View style={s.avatarRing}>
            {avatar ? (
              <Image source={{ uri: avatar }} style={s.avatar} />
            ) : (
              <View style={s.avatarPlaceholder}>
                <Text style={s.avatarInitials}>{initials}</Text>
              </View>
            )}
            <TouchableOpacity style={s.cameraBtn}>
              <Ionicons name="camera" size={scale(14)} color="#fff" />
            </TouchableOpacity>
          </View>
          <Text style={s.avatarName}>
            {firstName} {lastName}
          </Text>
          <Text style={s.avatarHint}>Tap the camera to change photo</Text>
        </View>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={s.scrollContent}
          keyboardShouldPersistTaps="handled"
          automaticallyAdjustKeyboardInsets
        >
          {/* Personal Info Card */}
          <View style={s.card}>
            <View style={s.cardHeader}>
              <Ionicons name="person-circle-outline" size={scale(20)} color={GOLD} />
              <Text style={s.cardTitle}>Personal Information</Text>
            </View>

            <View style={s.nameRow}>
              <View style={[s.field, { flex: 1 }]}>
                <Text style={s.label}>First Name</Text>
                <View
                  style={[
                    s.inputWrap,
                    focusedField === "firstName" && s.inputWrapFocused,
                  ]}
                >
                  <TextInput
                    style={s.input}
                    value={firstName}
                    onChangeText={setFirstName}
                    placeholder="First name"
                    placeholderTextColor="#ccc"
                    onFocus={() => setFocusedField("firstName")}
                    onBlur={() => setFocusedField(null)}
                  />
                </View>
              </View>

              <View style={[s.field, { flex: 1 }]}>
                <Text style={s.label}>Last Name</Text>
                <View
                  style={[
                    s.inputWrap,
                    focusedField === "lastName" && s.inputWrapFocused,
                  ]}
                >
                  <TextInput
                    style={s.input}
                    value={lastName}
                    onChangeText={setLastName}
                    placeholder="Last name"
                    placeholderTextColor="#ccc"
                    onFocus={() => setFocusedField("lastName")}
                    onBlur={() => setFocusedField(null)}
                  />
                </View>
              </View>
            </View>
          </View>

          {/* Contact Info Card */}
          <View style={s.card}>
            <View style={s.cardHeader}>
              <Ionicons name="mail-outline" size={scale(20)} color={GOLD} />
              <Text style={s.cardTitle}>Contact Information</Text>
            </View>

            <View style={s.field}>
              <Text style={s.label}>Email Address</Text>
              <View
                style={[
                  s.inputWrap,
                  focusedField === "email" && s.inputWrapFocused,
                ]}
              >
                <Ionicons name="mail-outline" size={scale(16)} color="#bbb" />
                <TextInput
                  style={s.input}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Email address"
                  placeholderTextColor="#ccc"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                />
              </View>
            </View>

            <View style={s.field}>
              <Text style={s.label}>Phone Number</Text>
              <View
                style={[
                  s.inputWrap,
                  focusedField === "phone" && s.inputWrapFocused,
                ]}
              >
                <Ionicons name="call-outline" size={scale(16)} color="#bbb" />
                <TextInput
                  style={s.input}
                  value={phone}
                  onChangeText={setPhone}
                  placeholder="Phone number"
                  placeholderTextColor="#ccc"
                  keyboardType="phone-pad"
                  onFocus={() => setFocusedField("phone")}
                  onBlur={() => setFocusedField(null)}
                />
              </View>
            </View>
          </View>

          {/* Change Password Card */}
          <View style={s.card}>
            <View style={s.cardHeader}>
              <Ionicons name="lock-closed-outline" size={scale(20)} color={GOLD} />
              <Text style={s.cardTitle}>Change Password</Text>
            </View>

            <View style={s.field}>
              <Text style={s.label}>Current Password</Text>
              <View
                style={[
                  s.inputWrap,
                  focusedField === "currentPassword" && s.inputWrapFocused,
                ]}
              >
                <Ionicons name="lock-closed-outline" size={scale(16)} color="#bbb" />
                <TextInput
                  style={s.input}
                  value={currentPassword}
                  onChangeText={setCurrentPassword}
                  placeholder="Enter current password"
                  placeholderTextColor="#ccc"
                  secureTextEntry={!showCurrentPassword}
                  onFocus={() => setFocusedField("currentPassword")}
                  onBlur={() => setFocusedField(null)}
                />
                <TouchableOpacity
                  onPress={() => setShowCurrentPassword(!showCurrentPassword)}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <Ionicons
                    name={showCurrentPassword ? "eye-off-outline" : "eye-outline"}
                    size={scale(18)}
                    color="#bbb"
                  />
                </TouchableOpacity>
              </View>
            </View>

            <View style={s.field}>
              <Text style={s.label}>New Password</Text>
              <View
                style={[
                  s.inputWrap,
                  focusedField === "newPassword" && s.inputWrapFocused,
                ]}
              >
                <Ionicons name="key-outline" size={scale(16)} color="#bbb" />
                <TextInput
                  style={s.input}
                  value={newPassword}
                  onChangeText={setNewPassword}
                  placeholder="Enter new password"
                  placeholderTextColor="#ccc"
                  secureTextEntry={!showNewPassword}
                  onFocus={() => setFocusedField("newPassword")}
                  onBlur={() => setFocusedField(null)}
                />
                <TouchableOpacity
                  onPress={() => setShowNewPassword(!showNewPassword)}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <Ionicons
                    name={showNewPassword ? "eye-off-outline" : "eye-outline"}
                    size={scale(18)}
                    color="#bbb"
                  />
                </TouchableOpacity>
              </View>
              <PasswordStrengthMeter styles={s} password={newPassword} />
            </View>

            <View style={s.field}>
              <Text style={s.label}>Confirm New Password</Text>
              <View
                style={[
                  s.inputWrap,
                  focusedField === "confirmPassword" && s.inputWrapFocused,
                ]}
              >
                <Ionicons name="key-outline" size={scale(16)} color="#bbb" />
                <TextInput
                  style={s.input}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  placeholder="Confirm new password"
                  placeholderTextColor="#ccc"
                  secureTextEntry={!showConfirmPassword}
                  onFocus={() => setFocusedField("confirmPassword")}
                  onBlur={() => setFocusedField(null)}
                />
                <TouchableOpacity
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <Ionicons
                    name={showConfirmPassword ? "eye-off-outline" : "eye-outline"}
                    size={scale(18)}
                    color="#bbb"
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Save Button */}
          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <TouchableOpacity
              style={s.saveButton}
              activeOpacity={0.85}
              onPress={handleSave}
              disabled={isPending}
            >
              {isPending ? (
                <ActivityIndicator color={GOLD} />
              ) : (
                <>
                  <Ionicons
                    name="checkmark-circle"
                    size={scale(20)}
                    color={GOLD}
                  />
                  <Text style={s.saveButtonText}>Save Changes</Text>
                </>
              )}
            </TouchableOpacity>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
