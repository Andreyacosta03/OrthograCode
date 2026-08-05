import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { StatusBar, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1 }}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="transparent"
        translucent
      />
      {/* Global Tab Navigator configuration and styling */}
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: "#4A61DD",
          tabBarInactiveTintColor: "#53575d",
          tabBarStyle: {
            borderTopWidth: 0,
            elevation: 10,
            height: 40 + insets.bottom,
            paddingBottom: insets.bottom > 0 ? insets.bottom : 10,
            shadowColor: "#000",
            shadowOpacity: 0.1,
            shadowRadius: 10,
          },
          headerShown: false,
        }}
      >
        {/* Home Tab */}
        <Tabs.Screen
          name="index"
          options={{
            title: "Inicio",
            tabBarIcon: ({ color }) => (
              <Ionicons name="home" size={22} color={color} />
            ),
          }}
        />

        {/* Progress / Reports Tab */}
        <Tabs.Screen
          name="progress"
          options={{
            title: "Progreso",
            tabBarIcon: ({ color }) => (
              <Ionicons name="bar-chart" size={22} color={color} />
            ),
          }}
        />

        {/* User Profile Tab */}
        <Tabs.Screen
          name="profile"
          options={{
            title: "Perfil",
            tabBarIcon: ({ color }) => (
              <Ionicons name="person" size={22} color={color} />
            ),
          }}
        />
      </Tabs>
    </View>
  );
}
