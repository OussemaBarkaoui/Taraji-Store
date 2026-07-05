import { Ionicons } from "@expo/vector-icons";
import { ActivityIndicator, Platform, Pressable, Text } from "react-native";

import { moderateScale } from "@/shared/utils/responsive";

type Props = {
  label: string;
  onPress: () => void;
  loading?: boolean;
  containerStyle: any;
  textStyle: any;
  arrowStyle: any;
  iconName?: keyof typeof Ionicons.glyphMap;
};

export default function AuthSubmitButton({
  label,
  onPress,
  loading,
  containerStyle,
  textStyle,
  arrowStyle,
  iconName = "arrow-forward",
}: Props) {
  return (
    <Pressable
      style={({ pressed }) => [
        containerStyle,
        pressed && !loading && Platform.OS === "ios"
          ? { opacity: 0.85, transform: [{ scale: 0.98 }] }
          : null,
      ]}
      android_ripple={{ color: "rgba(0,0,0,0.15)" }}
      onPress={onPress}
      disabled={loading}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !!loading, busy: !!loading }}
    >
      {loading ? (
        <ActivityIndicator color="#1a0a00" />
      ) : (
        <>
          <Text style={textStyle}>{label}</Text>
          <Ionicons
            name={iconName}
            size={moderateScale(17)}
            color="#1a0a00"
            style={arrowStyle}
          />
        </>
      )}
    </Pressable>
  );
}
