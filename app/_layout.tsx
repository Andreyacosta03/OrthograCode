import { UserContext, UserProvider } from "@/utils/userContext";
import { Stack, useSegments } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useContext, useEffect } from "react";

// Prevent the splash screen from hiding automatically during app launch
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  // Track active route segments for navigation and auth guards
  const segments = useSegments();

  // Debug log to monitor route changes in development
  console.log("Current segments:", segments);

  return (
    // Provide global user authentication state to the entire app
    <UserProvider>
      {/* Render the current active child route */}
      <RootLayoutNav />
    </UserProvider>
  );
}

function RootLayoutNav() {
  const { isLoggedIn, isLoading } = useContext(UserContext);

  useEffect(() => {
    if (!isLoading) {
      SplashScreen.hideAsync();
    }
  }, [isLoading]);

  if (isLoading) return null;
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={isLoggedIn}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>

      <Stack.Protected guard={!isLoggedIn}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
    </Stack>
  );
}
