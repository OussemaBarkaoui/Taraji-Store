import { Ionicons } from "@expo/vector-icons";
import {
  ActivityIndicator,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { moderateScale } from "@/shared/utils/responsive";

type Props = {
  label: string;
  onPress: () => void;
  loading?: boolean;
  containerStyle: any;
  sheenStyle: any;
  textStyle: any;
  arrowStyle: any;
  iconName?: keyof typeof Ionicons.glyphMap;
};

export default function AuthSubmitButton({
  label,
  onPress,
  loading,
  containerStyle,
  sheenStyle,
  textStyle,
  arrowStyle,
  iconName = "arrow-forward",
}: Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.88}
      style={containerStyle}
      onPress={onPress}
      disabled={loading}
    >
      <View style={sheenStyle} />
      {loading ? (
        <ActivityIndicator color="#1a0a00" />
      ) : (
        <>
          <Text style={textStyle}>{label}</Text>
          <View style={arrowStyle}>
            <Ionicons name={iconName} size={moderateScale(16)} color="#1a0a00" />
          </View>
        </>
      )}
    </TouchableOpacity>
  );
}
