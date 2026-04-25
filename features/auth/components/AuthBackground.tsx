import { View } from "react-native";

type Props = {
  styles: {
    bgBase: any;
    bgGlow1: any;
    bgGlow2: any;
    bgGold: any;
    decoLineTop: any;
    decoLineMid: any;
  };
};

export default function AuthBackground({ styles }: Props) {
  return (
    <>
      <View style={styles.bgBase} />
      <View style={styles.bgGlow1} />
      <View style={styles.bgGlow2} />
      <View style={styles.bgGold} />
      <View style={styles.decoLineTop} />
      <View style={styles.decoLineMid} />
    </>
  );
}
