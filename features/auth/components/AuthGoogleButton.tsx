import { Image, Text, TouchableOpacity, View } from "react-native";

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
  return (
    <TouchableOpacity activeOpacity={0.8} style={styles.googleBtn} onPress={onPress}>
      <View style={styles.googleIconWrapper}>
        <Image
          source={require("@/assets/Logogoogle.png")}
          style={styles.googleIcon}
        />
      </View>
      <Text style={styles.googleBtnText}>Google</Text>
    </TouchableOpacity>
  );
}
