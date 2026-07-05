import { Stack, router } from "expo-router";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { AppState } from "react-native";
import { focusManager } from "@tanstack/react-query";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import { createAsyncStoragePersister } from "@tanstack/query-async-storage-persister";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { CartProvider } from "@/features/cart/context/CartContext";
import { FavoritesProvider } from "@/features/favorites/context/FavoritesContext";
import { useAuthStore } from "@/features/auth/store/authStore";
import { queryClient } from "@/features/auth/api";
import { setOnUnauthorized, setToastHandler } from "@/features/auth/api/client";
import { usePushNotifications } from "@/features/notifications/usePushNotifications";
import "@/shared/i18n";
import { useLanguage } from "@/shared/i18n/languageStore";
import ToastHost, { showToast } from "@/shared/components/Toast";
import ConfirmHost from "@/shared/components/ConfirmDialog";

// Keep the native splash visible until BOTH the font and the persisted session
// are ready, so the entry redirect (app/index.tsx) is never made against a
// not-yet-hydrated auth store.
SplashScreen.preventAutoHideAsync().catch(() => {});

const asyncPersister = createAsyncStoragePersister({
  storage: AsyncStorage,
  // Namespaced so it doesn't collide with other AsyncStorage usage.
  key: "RQ_CATALOG_CACHE",
});

// Whitelist of cacheable, non-sensitive catalog queries. Cart, auth,
// loyalty, orders, and favorites are intentionally excluded — they must
// be fresh and some are sensitive.
const PERSISTED_KEYS = [
  "products",
  "categories",
  "collections",
  "banners",
  "promos",
];

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    "BebasNeue": require("@/assets/fonts/BebasNeue-Regular.ttf"),
  });

  // Whether the persisted auth session has finished loading from storage.
  const authHydrated = useAuthStore((s) => s.isHydrated);

  // Safety net: never let the splash hang. If hydration hasn't reported within
  // a few seconds (e.g. storage hiccup), proceed anyway — the entry redirect
  // then falls back to the login route rather than freezing on the splash.
  const [hydrationTimedOut, setHydrationTimedOut] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setHydrationTimedOut(true), 3000);
    return () => clearTimeout(t);
  }, []);

  // Never let the font block the app: proceed when it loads, errors, or the
  // safety timeout elapses — the UI just falls back to the system font.
  const fontsReady = fontsLoaded || Boolean(fontError) || hydrationTimedOut;
  const appReady = fontsReady && (authHydrated || hydrationTimedOut);

  // Push notifications — registers the device token with the backend when
  // the user is logged in, and routes notification taps to the right screen.
  usePushNotifications();

  // Instantiate the language store early so the persisted choice is applied
  // to i18next before the app renders, and the tree re-renders on switch.
  useLanguage((s) => s.lang);

  useEffect(() => {
    setToastHandler(showToast);
    setOnUnauthorized(() => router.replace("/auth/login"));
    return () => {
      setToastHandler(null);
      setOnUnauthorized(null);
    };
  }, []);

  // Refetch stale queries when the app returns to the foreground, so changes
  // made elsewhere (e.g. the admin backend) appear without a manual reload.
  useEffect(() => {
    const sub = AppState.addEventListener("change", (status) => {
      focusManager.setFocused(status === "active");
    });
    return () => sub.remove();
  }, []);

  // Hide the native splash only once fonts AND the session are ready.
  useEffect(() => {
    if (appReady) SplashScreen.hideAsync().catch(() => {});
  }, [appReady]);

  if (!appReady) return null;

  return (
    <SafeAreaProvider>
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{
        persister: asyncPersister,
        maxAge: 1000 * 60 * 60 * 24 * 7, // keep persisted data up to 7 days
        dehydrateOptions: {
          shouldDehydrateQuery: (q) =>
            PERSISTED_KEYS.includes(q.queryKey?.[0] as string),
        },
      }}
    >
      <FavoritesProvider>
        <CartProvider>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="auth" options={{ headerShown: false }} />
            <Stack.Screen name="(tabs)" />
            <Stack.Screen
              name="product/[id]"
              options={{
                presentation: "transparentModal",
                animation: "slide_from_bottom",
                gestureEnabled: true,
                gestureDirection: "vertical",
                headerShown: false,
                contentStyle: { backgroundColor: "transparent" },
              }}
            />
            <Stack.Screen
              name="product/customize"
              options={{
                animation: "slide_from_right",
                headerShown: false,
              }}
            />
            <Stack.Screen name="category/[label]" />
            <Stack.Screen
              name="checkout"
              options={{
                animation: 'slide_from_right',
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="orders"
              options={{ animation: "slide_from_right", headerShown: false }}
            />
            <Stack.Screen
              name="order/[id]"
              options={{ animation: "slide_from_right", headerShown: false }}
            />
            <Stack.Screen
              name="addresses"
              options={{ animation: "slide_from_right", headerShown: false }}
            />
            <Stack.Screen
              name="event/[slug]"
              options={{ animation: "slide_from_right", headerShown: false }}
            />
          </Stack>
          <ToastHost />
          <ConfirmHost />
        </CartProvider>
      </FavoritesProvider>
    </PersistQueryClientProvider>
    </SafeAreaProvider>
  );
}
