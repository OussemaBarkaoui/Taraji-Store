import { Image, Text, TouchableOpacity, View } from "react-native";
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
    <TouchableOpacity
      activeOpacity={0.8}
      style={styles.googleBtn}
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
    </TouchableOpacity>
  );
}
