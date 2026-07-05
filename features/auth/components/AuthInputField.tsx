import { Ionicons } from "@expo/vector-icons";
import { ReactNode } from "react";
import {
  KeyboardTypeOptions,
  Text,
  TextInput,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";

import { moderateScale } from "@/shared/utils/responsive";

type Props = {
  styles: Record<string, any>;
  label?: string;
  iconName: keyof typeof Ionicons.glyphMap;
  iconSize?: number;
  focused: boolean;
  onFocus: () => void;
  onBlur: () => void;
  value: string;
  onChangeText: (v: string) => void;
  placeholder: string;
  keyboardType?: KeyboardTypeOptions;
  secureTextEntry?: boolean;
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  rightSlot?: ReactNode;
  labelRight?: ReactNode;
  match?: boolean;
  mismatch?: boolean;
  error?: string;
  inputStyle?: TextStyle | TextStyle[];
  wrapperStyle?: ViewStyle | ViewStyle[];
  flexInput?: boolean;
};

export default function AuthInputField({
  styles,
  label,
  iconName,
  iconSize,
  focused,
  onFocus,
  onBlur,
  value,
  onChangeText,
  placeholder,
  keyboardType,
  secureTextEntry,
  autoCapitalize,
  rightSlot,
  labelRight,
  match,
  mismatch,
  error,
  inputStyle,
  wrapperStyle,
  flexInput,
}: Props) {
  const size = iconSize ?? moderateScale(18);
  return (
    <View style={[styles.fieldWrapper, wrapperStyle]}>
      {label !== undefined && (
        labelRight !== undefined ? (
          <View style={styles.labelRow}>
            <Text style={styles.fieldLabel}>{label}</Text>
            {labelRight}
          </View>
        ) : (
          <Text style={styles.fieldLabel}>{label}</Text>
        )
      )}
      <View
        style={[
          styles.inputContainer,
          focused && styles.inputFocused,
          match && styles.inputMatch,
          (mismatch || error) && styles.inputMismatch,
        ]}
      >
        <Ionicons
          name={iconName}
          size={size}
          color={focused ? "#f9b418" : "#8a8a8a"}
          style={styles.inputIcon}
        />
        <TextInput
          style={[styles.textInput, flexInput && { flex: 1 }, inputStyle]}
          placeholder={placeholder}
          placeholderTextColor="#8a8a8a"
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
          autoCapitalize={autoCapitalize}
          value={value}
          onChangeText={onChangeText}
          onFocus={onFocus}
          onBlur={onBlur}
        />
        {rightSlot}
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}
