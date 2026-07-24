import { useFocusEffect, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useCallback } from "react";
import {
  BackHandler,
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
//Components
import { AuthButton } from "@/components/AuthButton";
import { AuthFooter } from "@/components/AuthFooter";
import { AuthInput } from "@/components/AuthInput";
import { Circle } from "@/components/Circle";

// Firebase Authenticaton
import { useSignIn } from "@/hooks/useSignIn";

// Screen dimensions for responsive UI scaling
const { width } = Dimensions.get("window");

export default function SignIn() {
  const {
    email,
    setEmail,
    password,
    setPassword,
    isLoading,
    handleLoginPress,
    handleForgotPassword,
  } = useSignIn();

  const router = useRouter();
  // Closes the app on hardware back press (Android) only while this screen is in focus
  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        BackHandler.exitApp();
        return true;
      };
      const subscribe = BackHandler.addEventListener(
        "hardwareBackPress",
        onBackPress,
      );
      return () => subscribe.remove();
    }, []),
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      {/* Decorative circle background */}
      <Circle windowWidth={width} />

      <View style={styles.content}>
        {/* Branding & Header */}
        <View style={styles.headerContainer}>
          <Text style={styles.title}>ORTHOGRACODE</Text>
          <Text style={styles.subtitle}>Continúa tu camino al aprendizaje</Text>
        </View>

        {/* Credentials Form */}
        <View style={styles.form}>
          <AuthInput
            value={email}
            label="Correo electrónico"
            placeholder="ejemplo@correo.com"
            placeholderTextColor="#A0A6AD"
            keyboardType="email-address"
            onChangeText={setEmail}
            autoCapitalize="none"
          />

          <AuthInput
            value={password}
            label="Contraseña"
            placeholder="••••••••"
            secureTextEntry
            onChangeText={setPassword}
          />

          <TouchableOpacity
            onPress={handleForgotPassword}
            style={styles.forgotContainer}
          >
            <Text style={styles.forgotPasswordText}>
              ¿Olvidaste tu contraseña?
            </Text>
          </TouchableOpacity>

          <AuthButton
            title="Ingresar"
            onPress={handleLoginPress}
            disabled={isLoading}
          />
        </View>

        {/* Alternative Actions / Navigation */}
        <AuthFooter
          title="¿No tienes cuenta?"
          linkText="Regístrate"
          onPress={() => router.push("/(auth)/SignUp")}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  content: {
    flex: 1,
    paddingHorizontal: 30,
    justifyContent: "center",
  },
  headerContainer: {
    marginBottom: 40,
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#4A61DD",
    letterSpacing: 1,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#6C7278",
  },
  form: {
    width: "100%",
  },
  forgotContainer: {
    alignSelf: "flex-end",
    marginBottom: 30,
  },
  forgotPasswordText: {
    color: "#4A61DD",
    fontSize: 14,
    fontWeight: "600",
  },
});
