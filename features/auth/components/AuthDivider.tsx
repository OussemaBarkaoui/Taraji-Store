import { Text, View } from "react-native";

type Props = {
  styles: {
    divider: any;
    dividerLine: any;
    orText: any;
  };
  label: string;
};

export default function AuthDivider({ styles, label }: Props) {
  return (
    <View style={styles.divider}>
      <View style={styles.dividerLine} />
      <Text style={styles.orText}>{label}</Text>
      <View style={styles.dividerLine} />
    </View>
  );
}
