import { Stack, router } from "expo-router";
import { useFonts } from "expo-font";
import { useEffect } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { CartProvider } from "@/features/cart/context/CartContext";
import { FavoritesProvider } from "@/features/favorites/context/FavoritesContext";
import { queryClient } from "@/features/auth/api";
import { setOnUnauthorized, setToastHandler } from "@/features/auth/api/client";
import ToastHost, { showToast } from "@/shared/components/Toast";
import ConfirmHost from "@/shared/components/ConfirmDialog";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    "BebasNeue": require("@/assets/fonts/BebasNeue-Regular.ttf"),
  });

  useEffect(() => {
    setToastHandler(showToast);
    setOnUnauthorized(() => router.replace("/auth/login"));
    return () => {
      setToastHandler(null);
      setOnUnauthorized(null);
    };
  }, []);

  if (!fontsLoaded) return null;

  return (
    <QueryClientProvider client={queryClient}>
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
          </Stack>
          <ToastHost />
          <ConfirmHost />
        </CartProvider>
      </FavoritesProvider>
    </QueryClientProvider>
  );
}
