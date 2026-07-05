import { Link } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

type Props = {
  styles: {
    footer: any;
    footerText: any;
    footerLink: any;
  };
  text: string;
  linkText: string;
  href?: string;
  onPress?: () => void;
};

export default function AuthFooterLink({ styles, text, linkText, href, onPress }: Props) {
  return (
    <View style={styles.footer}>
      <Text style={styles.footerText}>{text}</Text>
      {href ? (
        <Link href={href as any} accessibilityRole="link">
          <Text style={styles.footerLink}>{linkText}</Text>
        </Link>
      ) : (
        <TouchableOpacity
          onPress={onPress}
          accessibilityRole="link"
          accessibilityLabel={linkText}
          hitSlop={{ top: 10, bottom: 10, left: 6, right: 6 }}
        >
          <Text style={styles.footerLink}>{linkText}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
