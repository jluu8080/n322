import { Stack } from "expo-router";
import { ActivityIndicator, View } from "react-native";

import { useFonts } from "expo-font";
import { AuthProvider, useAuth } from "../contexts/AuthContext";

function RootNavigator() {
  const { user, loading } = useAuth();

  const [fontsLoaded] = useFonts({
    Inter: require("../../assets/fonts/Inter/Inter-VariableFont_opsz,wght.ttf"),
  });
  if (!fontsLoaded) return null;

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!user}>
        <Stack.Screen name="(public)/index" />
        <Stack.Screen name="(auth)/SignIn" />
        <Stack.Screen name="(auth)/CreateAccount" />
      </Stack.Protected>

      <Stack.Protected guard={!!user}>
        <Stack.Screen name="(protected)" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootNavigator></RootNavigator>
    </AuthProvider>
  );
}
