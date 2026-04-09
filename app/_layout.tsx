import { Stack } from "expo-router";
import { CartProvider } from "@/features/cart/context/CartContext";
import { FavoritesProvider } from "@/features/favorites/context/FavoritesContext";

export default function RootLayout() {
  return (
    <FavoritesProvider>
      <CartProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="register" />
          <Stack.Screen name="forgotPassword" options={{ presentation: "modal" }} />
          <Stack.Screen name="otpVerification" />
          <Stack.Screen name="changePassword" />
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
        </Stack>
      </CartProvider>
    </FavoritesProvider>
  );
}
