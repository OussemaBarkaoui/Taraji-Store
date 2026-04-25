import { Image, Text, View } from "react-native";

type Props = {
  styles: Record<string, any>;
  showBrand?: boolean;
};

export default function AuthLogoBadge({ styles, showBrand = true }: Props) {
  const badge       = styles.logoBadge      ?? styles.iconBadge;
  const ringOuter   = styles.logoRingOuter  ?? styles.iconRingOuter;
  const ringInner   = styles.logoRingInner  ?? styles.iconRingInner;
  const inner       = styles.logoInner      ?? styles.iconInner;

  return (
    <>
      <View style={badge}>
        <View style={ringOuter} />
        <View style={ringInner} />
        <View style={inner}>
          <Image
            source={require("@/assets/tarajistore.png")}
            style={styles.logo}
          />
        </View>
      </View>
      {showBrand && (
        <>
          <View style={styles.brandRow}>
            <View style={styles.brandLine} />
            <Text style={styles.brandName}>TARAJI</Text>
            <View style={styles.brandLine} />
          </View>
          <Text style={styles.brandTagline}>STORE</Text>
        </>
      )}
    </>
  );
}
