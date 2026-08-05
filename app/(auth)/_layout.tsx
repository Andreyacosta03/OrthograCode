import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <Stack initialRouteName="Welcome" screenOptions={{ headerShown: false }} />
  );
}
