import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const GOLD    = "#f9b418";
const DARK_RED = "#9b1917";
const BG      = "#0D0F14";

const TABS = [
  { name: "home",      title: "Home",      icon: "home",    iconOut: "home-outline"    },
  { name: "order",     title: "Orders",    icon: "receipt", iconOut: "receipt-outline" },
  { name: "favorites", title: "Favorites", icon: "heart",   iconOut: "heart-outline"   },
  { name: "profile",   title: "Profile",   icon: "person",  iconOut: "person-outline"  },
];

// ── Single tab button ───────────────────────────────────────────────────
function TabButton({
  tab,
  isFocused,
  onPress,
}: {
  tab: (typeof TABS)[number];
  isFocused: boolean;
  onPress: () => void;
}) {
  const scale   = useRef(new Animated.Value(1)).current;
  const glowOp  = useRef(new Animated.Value(0)).current;
  const labelOp = useRef(new Animated.Value(isFocused ? 1 : 0)).current;
  const pillW   = useRef(new Animated.Value(isFocused ? 1 : 0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale,   { toValue: isFocused ? 1.18 : 1,   tension: 70, friction: 10, useNativeDriver: true  }),
      Animated.timing(glowOp,  { toValue: isFocused ? 1 : 0,      duration: 220,              useNativeDriver: true  }),
      Animated.timing(labelOp, { toValue: isFocused ? 1 : 0,      duration: 180,              useNativeDriver: true  }),
      Animated.spring(pillW,   { toValue: isFocused ? 1 : 0,      tension: 60, friction: 12, useNativeDriver: false }),
    ]).start();
  }, [isFocused]);

  const pillWidth = pillW.interpolate({ inputRange: [0, 1], outputRange: [0, 80] });

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scale, { toValue: 0.85, duration: 80, useNativeDriver: true }),
      Animated.spring(scale,  { toValue: isFocused ? 1.18 : 1, tension: 80, friction: 8, useNativeDriver: true }),
    ]).start();
    onPress();
  };

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={1} style={btnS.wrap}>
      {/* Active pill background */}
      <Animated.View style={[btnS.pill, { width: pillWidth, opacity: pillW }]} />

      {/* Glow halo */}
      <Animated.View style={[btnS.glow, { opacity: glowOp }]} />

      <Animated.View style={{ transform: [{ scale }], alignItems: "center" }}>
        <Ionicons
          name={(isFocused ? tab.icon : tab.iconOut) as any}
          size={22}
          color={isFocused ? DARK_RED : "rgba(255,255,255,0.45)"}
        />
      </Animated.View>

      <Animated.Text style={[btnS.label, { opacity: labelOp, color: DARK_RED }]}>
        {tab.title}
      </Animated.Text>
    </TouchableOpacity>
  );
}

const btnS = StyleSheet.create({
  wrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    gap: 3,
  },
  pill: {
    position: "absolute",
    height: 46,
    backgroundColor: GOLD,
    borderRadius: 23,
  },
  glow: {
    position: "absolute",
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: GOLD,
    opacity: 0,
    // soft shadow-like halo via transform scale
  },
  label: {
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
});

// ── Custom Tab Bar ──────────────────────────────────────────────────────
function CustomTabBar({ state, descriptors, navigation }: any) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[barS.outer, { paddingBottom: insets.bottom + 6 }]}>
      {/* Top gold accent line */}
      <View style={barS.topLine} />

      <View style={barS.inner}>
        {state.routes.map((route: any, index: number) => {
          const tab = TABS.find((t) => t.name === route.name);
          if (!tab) return null; // hidden tabs like cart

          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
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
    </View>
  );
}

const barS = StyleSheet.create({
  outer: {
    backgroundColor: BG,
    borderTopWidth: 0,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 20,
  },
  topLine: {
    height: 1,
    marginHorizontal: 24,
    backgroundColor: "rgba(249,180,24,0.25)",
    marginBottom: 4,
  },
  inner: {
    flexDirection: "row",
    height: 56,
    paddingHorizontal: 8,
    alignItems: "center",
  },
});

// ── Layout ──────────────────────────────────────────────────────────────
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false, animation: "fade" }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tabs.Screen name="home"      options={{ title: "Home"      }} />
      <Tabs.Screen name="order"     options={{ title: "Orders"    }} />
      <Tabs.Screen name="favorites" options={{ title: "Favorites" }} />
      <Tabs.Screen name="profile"   options={{ title: "Profile"   }} />
      <Tabs.Screen name="cart"      options={{ href: null         }} />
    </Tabs>
  );
}