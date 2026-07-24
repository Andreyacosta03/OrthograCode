import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import {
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
import { useSignUp } from "@/hooks/useSignUp";

// Screen dimensions for responsive UI scaling
const { width } = Dimensions.get("window");

export default function SignUp() {
  const router = useRouter();

  const {
    fullName,
    setFullName,
    email,
    setEmail,
    password,
    setPassword,
    isLoading,
    handleSignupPress,
  } = useSignUp();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      {/* Decorative circle background */}
      <Circle windowWidth={width} />

      <View style={styles.content}>
        {/* Navigation Back Button & Header */}
        <View style={styles.headerContainer}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Text style={styles.backButtonText}>← Volver</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Crear Cuenta</Text>
          <Text style={styles.subtitle}>Únete a ORTHOGRACODE hoy</Text>
        </View>

        {/* Registration Form */}
        <View style={styles.form}>
          <AuthInput
            label="Nombre completo"
            value={fullName}
            placeholder="Tu nombre"
            placeholderTextColor="#A0A6AD"
            onChangeText={setFullName}
          />

          <AuthInput
            label="Correo electrónico"
            value={email}
            placeholder="ejemplo@correo.com"
            placeholderTextColor="#A0A6AD"
            keyboardType="email-address"
            onChangeText={setEmail}
            autoCapitalize="none"
          />

          <AuthInput
            label="Contraseña"
            value={password}
            placeholder="Mínimo 6 caracteres"
            placeholderTextColor="#A0A6AD"
            secureTextEntry
            onChangeText={setPassword}
          />
          <AuthButton
            title="Registrarme"
            onPress={handleSignupPress}
            disabled={isLoading}
          />
        </View>

        {/* Alternative Actions / Navigation */}
        <AuthFooter
          title="¿Ya tienes una cuenta?"
          linkText="Inicia sesión"
          onPress={() => router.push("/(auth)/SignIn")}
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
    marginBottom: 30,
  },
  backButton: {
    marginBottom: 20,
  },
  backButtonText: {
    color: "#4A61DD",
    fontWeight: "600",
    fontSize: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#4A61DD",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#6C7278",
  },
  form: {
    width: "100%",
  },
});
