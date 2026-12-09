import { Stack } from "expo-router";
import { WishlistProvider } from "../../contexts/WishlistContext";

export const unstable_settings =
{
  initialRouteName: "Wishlist",
}

export default function ProtectedLayout()
{
  return (
    <WishlistProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Wishlist"/>
        <Stack.Screen name="AddItem"/>
      </Stack>
    </WishlistProvider>
  );
}