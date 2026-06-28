import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { useEffect, useRef } from "react";
import {
  Animated,
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BlurView } from "expo-blur";
import * as Haptics from "expo-haptics";
import { useTranslation } from "react-i18next";
import SupportFab from "@/features/support/components/SupportFab";

const { width } = Dimensions.get("window");

const GOLD = "#f9b418";
const DARK_RED = "#9b1917";

const TABS = [
  { name: "home", labelKey: "tabs.home", icon: "home", iconOut: "home-outline" },
  { name: "order", labelKey: "tabs.orders", icon: "receipt", iconOut: "receipt-outline" },
  { name: "favorites", labelKey: "tabs.favorites", icon: "heart", iconOut: "heart-outline" },
  { name: "profile", labelKey: "tabs.profile", icon: "person", iconOut: "person-outline" },
];

// ── Tab Button ─────────────────────────────
function TabButton({ tab, isFocused, onPress }: any) {
  const { t } = useTranslation();
  const scale = useRef(new Animated.Value(1)).current;
  const labelOp = useRef(new Animated.Value(isFocused ? 1 : 0.7)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: isFocused ? 1.15 : 1,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.timing(labelOp, {
        toValue: isFocused ? 1 : 0.6,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, [isFocused]);

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    Animated.sequence([
      Animated.timing(scale, {
        toValue: 0.9,
        duration: 80,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: isFocused ? 1.15 : 1,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();

    onPress();
  };

  return (
    <TouchableOpacity onPress={handlePress} style={btnS.wrap}>
      <Animated.View style={{ transform: [{ scale }], alignItems: "center" }}>
        <Ionicons
          name={(isFocused ? tab.icon : tab.iconOut) as any}
          size={22}
          color={isFocused ? GOLD : "rgba(255,255,255,0.4)"}
        />

        <Animated.Text
          style={[
            btnS.label,
            {
              opacity: labelOp,
              color: isFocused ? GOLD : "rgba(255,255,255,0.5)",
            },
          ]}
        >
          {t(tab.labelKey)}
        </Animated.Text>
      </Animated.View>
    </TouchableOpacity>
  );
}

const btnS = StyleSheet.create({
  wrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: 10,
    marginTop: 4,
    fontWeight: "600",
  },
});

// ── Custom Tab Bar ─────────────────────────
function CustomTabBar({ state, navigation }: any) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[barS.container, { paddingBottom: insets.bottom + 10 }]} pointerEvents="box-none">
      <BlurView intensity={90} tint="dark" style={barS.blur} pointerEvents="none">
        <View style={barS.inner} pointerEvents="auto">
          {state.routes.map((route: any, index: number) => {
            const tab = TABS.find((t) => t.name === route.name);
            if (!tab) return null;

            const isFocused = state.index === index;

            const onPress = () => {
              const event = navigation.emit({
                type: "tabPress",
                target: route.key,
                canPreventDefault: true,
              });

              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
              }
            };

            return (
              <TabButton
                key={route.key}
                tab={tab}
                isFocused={isFocused}
                onPress={onPress}
              />
            );
          })}
        </View>
      </BlurView>
    </View>
  );
}

const barS = StyleSheet.create({
  container: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 10,
    pointerEvents: "box-none",
  },
  blur: {
    borderRadius: 30,
    overflow: "hidden",
    backgroundColor: "rgba(13,15,20,0.6)",
    height: 65,
    pointerEvents: "box-none",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 25,
  },
  inner: {
    flexDirection: "row",
    flex: 1,
    pointerEvents: "box-none",
  },
});

// ── Layout ────────────────────────────────
export default function TabsLayout() {
  return (
    <View style={{ flex: 1 }}>
      <Tabs
        screenOptions={{ headerShown: false }}
        tabBar={(props) => <CustomTabBar {...props} />}
      >
        <Tabs.Screen name="home" />
        <Tabs.Screen name="order" />
        <Tabs.Screen name="favorites" />
        <Tabs.Screen name="profile" />
        <Tabs.Screen name="cart" options={{ href: null }} />
      </Tabs>

      {/* App-wide floating chatbot button + popup, above the tab bar. */}
      <SupportFab />
    </View>
  );
}