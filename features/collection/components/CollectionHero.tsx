import { Image, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { API_BASE_URL } from "@/features/auth/api/client";
import { scale, verticalScale } from "@/shared/utils/responsive";

type Props = {
  imageUrl: string;
  name: string;
  description?: string;
  productCount: number;
};

const resolveImageUrl = (url: string): string => {
  if (!url) return url;
  if (/^https?:\/\//i.test(url)) return url;
  const base = (API_BASE_URL ?? "").replace(/\/+$/, "");
  const path = url.startsWith("/") ? url : `/${url}`;
  return `${base}${path}`;
};

/**
 * Hero block shown above the chip row when the user lands on a specific
 * collection (i.e. `selectedCollection !== "All"`). Image + name +
 * optional description + product count.
 */
export default function CollectionHero({
  imageUrl,
  name,
  description,
  productCount,
}: Props) {
  return (
    <View style={s.wrap}>
      <Image
        source={{ uri: resolveImageUrl(imageUrl) }}
        style={s.image}
        resizeMode="cover"
      />
      <LinearGradient
        colors={["rgba(0,0,0,0.1)", "rgba(0,0,0,0.55)", "rgba(0,0,0,0.92)"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={s.content}>
        <Text style={s.eyebrow}>
          {productCount} item{productCount !== 1 ? "s" : ""}
        </Text>
        <Text style={s.title} numberOfLines={2}>
          {name}
        </Text>
        {description ? (
          <Text style={s.description} numberOfLines={3}>
            {description}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  wrap: {
    height: verticalScale(180),
    borderRadius: scale(20),
    overflow: "hidden",
    marginHorizontal: scale(20),
    marginBottom: verticalScale(16),
    backgroundColor: "#1a1a1a",
  },
  image: {
    ...StyleSheet.absoluteFillObject,
  },
  content: {
    flex: 1,
    justifyContent: "flex-end",
    padding: scale(18),
  },
  eyebrow: {
    fontSize: scale(11),
    fontWeight: "800",
    color: "rgba(255,255,255,0.75)",
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  title: {
    fontSize: scale(22),
    fontWeight: "800",
    color: "#fff",
    marginTop: verticalScale(4),
    lineHeight: scale(28),
  },
  description: {
    fontSize: scale(12),
    color: "rgba(255,255,255,0.8)",
    marginTop: verticalScale(6),
    lineHeight: scale(17),
  },
});
