import { useRef, useState } from "react";
import {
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
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { scale } from "@/shared/utils/responsive";
import { GOLD } from "@/shared/constants/Colors";
import { editProfileStyles as s } from "./EditProfileScreen.styles";

const USER = {
  firstName: "Oussema",
  lastName: "Barkaoui",
  email: "oussema.barkaoui@taraji.tn",
  phone: "+216 55 123 456",
  avatar: null as string | null,
};

export default function EditProfileScreen() {
  const router = useRouter();
  const [firstName, setFirstName] = useState(USER.firstName);
  const [lastName, setLastName] = useState(USER.lastName);
  const [email, setEmail] = useState(USER.email);
  const [phone, setPhone] = useState(USER.phone);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [focusedField, setFocusedField] = useState<string | null>(null);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const initials = `${USER.firstName[0]}${USER.lastName[0]}`;

  const handleSave = () => {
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
    ]).start(() => router.back());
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
            {USER.avatar ? (
              <Image source={{ uri: USER.avatar }} style={s.avatar} />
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
            >
              <Ionicons name="checkmark-circle" size={scale(20)} color={GOLD} />
              <Text style={s.saveButtonText}>Save Changes</Text>
            </TouchableOpacity>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
