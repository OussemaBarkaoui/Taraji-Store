import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { ImageBackground, Text, TouchableOpacity, View } from "react-native";
import { useCategoryTree } from "@/features/category/hooks/useCategoryTree";
import { scale } from "@/shared/utils/responsive";
import { homeShortcutsStyles as styles } from "./HomeShortcuts.styles";

const CUSTOMIZATION_BG = require("@/assets/customization/customization-image.png");
const CATEGORIES_BG = require("@/assets/categories-shop.png");


export default function HomeShortcuts() {
  const router = useRouter();
  const { t } = useTranslation();
  const { data } = useCategoryTree();
  const firstTopLevel = data?.items?.[0];

  const handleShopByCategory = () => {
    router.push({
      pathname: "/category/[label]",
      params: { label: firstTopLevel?.name ?? "Match Kits" },
    });
  };

  const handleCustomize = () => {
    router.push("/product/customize");
  };

  return (
    <View style={styles.row}>
      {/* Shop by Category */}
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={handleShopByCategory}
        style={styles.cardWrap}
      >
        <ImageBackground
          source={CATEGORIES_BG}
          style={styles.card}
          imageStyle={styles.cardImage}
          resizeMode="cover"
        >
          {/* Black gradient overlay for legibility — fades darkest at the bottom */}
          <LinearGradient
            colors={["rgba(0,0,0,0.15)", "rgba(0,0,0,0.55)", "rgba(0,0,0,0.92)"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.cardOverlay}
          />

          <View style={styles.iconBubble}>
            <Ionicons name="grid" size={scale(22)} color="#fff" />
          </View>
          <View style={{ flex: 1 }} />
          <Text style={styles.eyebrow}>{t("home.browse")}</Text>
          <Text style={styles.title} numberOfLines={2}>
            {t("home.shopByCategory")}
          </Text>
          <Text style={styles.subtitle} numberOfLines={1}>
            {t("home.exploreStore")}
          </Text>
        </ImageBackground>
      </TouchableOpacity>

      {/* Customize Your Jersey */}
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={handleCustomize}
        style={styles.cardWrap}
      >
        <ImageBackground
          source={CUSTOMIZATION_BG}
          style={styles.card}
          imageStyle={styles.cardImage}
          resizeMode="cover"
        >
          {/* Black gradient overlay for legibility — fades darkest at the bottom */}
          <LinearGradient
            colors={["rgba(0,0,0,0.15)", "rgba(0,0,0,0.55)", "rgba(0,0,0,0.92)"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.cardOverlay}
          />

          <View style={styles.iconBubble}>
            <Ionicons name="brush" size={scale(22)} color="#fff" />
          </View>
          <View style={{ flex: 1 }} />
          <Text style={styles.eyebrow}>{t("home.design")}</Text>
          <Text style={styles.title} numberOfLines={2}>
            {t("home.customizeJersey")}
          </Text>
          <Text style={styles.subtitle} numberOfLines={1}>
            {t("home.makeYours")}
          </Text>
        </ImageBackground>
      </TouchableOpacity>
    </View>
  );
}
