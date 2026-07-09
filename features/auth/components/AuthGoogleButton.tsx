import { Image, Platform, Pressable, Text, View } from "react-native";
import { useTranslation } from "react-i18next";

type Props = {
  styles: {
    googleBtn: any;
    googleIconWrapper: any;
    googleIcon: any;
    googleBtnText: any;
  };
  onPress?: () => void;
};

export default function AuthGoogleButton({ styles, onPress }: Props) {
  const { t } = useTranslation();
  return (
    <Pressable
      style={({ pressed }) => [
        styles.googleBtn,
        pressed && Platform.OS === "ios" ? { opacity: 0.7 } : null,
      ]}
      android_ripple={{ color: "rgba(255,255,255,0.12)" }}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={t("auth.continueWithGoogle")}
    >
      <View style={styles.googleIconWrapper}>
        <Image
          source={require("@/assets/Logogoogle.png")}
          style={styles.googleIcon}
        />
      </View>
      <Text style={styles.googleBtnText}>{t("auth.continueWithGoogle")}</Text>
    </Pressable>
  );
}
