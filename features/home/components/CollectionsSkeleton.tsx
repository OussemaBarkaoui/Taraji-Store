import { ScrollView, View } from "react-native";
import ShimmerBlock from "@/shared/components/ShimmerBlock";
import { collectionsStyles as styles } from "./Collections.styles";

const PLACEHOLDER_COUNT = 3;

/** Shimmer placeholder for the home `Collections` rail. */
export default function CollectionsSkeleton() {
  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <View>
          <ShimmerBlock style={{ width: 180, height: 18, borderRadius: 4 }} />
          <View style={{ height: 6 }} />
          <ShimmerBlock style={{ width: 130, height: 11, borderRadius: 4 }} />
        </View>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {Array.from({ length: PLACEHOLDER_COUNT }).map((_, i) => (
          <ShimmerBlock key={`col-sk-${i}`} style={styles.card} />
        ))}
      </ScrollView>
    </View>
  );
}
