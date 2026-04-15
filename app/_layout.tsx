import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import { CartProvider } from "@/features/cart/context/CartContext";
import { FavoritesProvider } from "@/features/favorites/context/FavoritesContext";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    "BebasNeue": require("@/assets/fonts/BebasNeue-Regular.ttf"),
  });

  if (!fontsLoaded) return null;

  return (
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
      </CartProvider>
    </FavoritesProvider>
  );
}
