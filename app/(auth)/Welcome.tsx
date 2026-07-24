import { useRouter } from "expo-router";
import React from "react";
import {
  Dimensions,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

//Components
import { Circle } from "@/components/Circle";
import { AuthButton } from "../../components/AuthButton";
// Screen dimensions for responsive UI scaling
const { width } = Dimensions.get("window");

export default function Welcome() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top + 16, paddingBottom: insets.bottom },
      ]}
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor="transparent"
        translucent
      />

      {/* Decorative background circle */}
      <Circle windowWidth={width} />

      <View style={styles.content}>
        {/* Illustration or image container placeholder */}
        <View style={styles.imageContainer}></View>

        {/* Onboarding welcome text */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>Domina nuevas habilidades hoy</Text>
          <Text style={styles.subtitle}>
            Mejora tu redacción académica y accede a módulos de aprendizaje con
            diferentes temáticas de ortografía.
          </Text>
        </View>

        {/* Authentication action buttons */}
        <View style={styles.buttonContainer}>
          <AuthButton
            title="Ingresar"
            onPress={() => router.push("/(auth)/SignIn")}
          />

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => router.push("/(auth)/SignUp")}
          >
            <Text style={styles.secondaryButtonText}>Ya tengo una cuenta</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 30,
    paddingVertical: 50,
  },
  imageContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  image: {
    width: width * 0.8,
    height: width * 0.8,
  },
  textContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1A1C1E",
    textAlign: "center",
    marginBottom: 15,
    lineHeight: 34,
  },
  subtitle: {
    fontSize: 16,
    color: "#6C7278",
    textAlign: "center",
    lineHeight: 24,
    paddingHorizontal: 10,
  },
  buttonContainer: {
    width: "100%",
    gap: 15,
  },
  secondaryButton: {
    paddingVertical: 10,
    alignItems: "center",
  },
  secondaryButtonText: {
    color: "#4A61DD",
    fontSize: 16,
    fontWeight: "600",
  },
});
