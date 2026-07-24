import { auth } from "@/firebase/firebaseConfig";
import { useRouter } from "expo-router";
import {
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { useState } from "react";
import { Alert } from "react-native";

export const useSignIn = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const isValidEmail = (text: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(text);
  };

  const handleLoginPress = async () => {
    const cleanedEmail = email.trim();

    if (!cleanedEmail || !password) {
      Alert.alert("Campos vacíos", "Por favor, completa todos los campos.");
      return;
    }

    if (!isValidEmail(cleanedEmail)) {
      Alert.alert(
        "Formato inválido",
        "Por favor, ingresa un correo electrónico válido.",
      );
      return;
    }

    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, cleanedEmail, password);
      router.replace("/(tabs)");
    } catch (error: any) {
      //Specific Firebase errors
      if (
        error?.code === "auth/wrong-password" ||
        error?.code === "auth/user-not-found" ||
        error?.code === "auth/invalid-credential"
      ) {
        Alert.alert(
          "Credenciales incorrectas",
          "El correo o la contraseña no son válidos.",
        );
      } else if (error?.code === "auth/too-many-requests") {
        Alert.alert(
          "Cuenta bloqueada temporalmente",
          "Demasiados intentos fallidos. Inténtalo más tarde o restablece tu contraseña.",
        );
      } else if (error?.code === "auth/invalid-email") {
        Alert.alert(
          "Correo inválido",
          "El formato del correo electrónico no es correcto.",
        );
      } else {
        Alert.alert("Error", "Ocurrió un error inesperado al iniciar sesión.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    const cleanedEmail = email.trim();

    if (!cleanedEmail) {
      Alert.alert(
        "Campo vacío",
        "Por favor, completa el campo de correo electrónico para enviar el enlace de recuperación.",
      );
      return;
    }

    if (!isValidEmail(cleanedEmail)) {
      Alert.alert(
        "Formato inválido",
        "Por favor, ingresa un correo electrónico válido.",
      );
      return;
    }

    setIsLoading(true);
    try {
      await sendPasswordResetEmail(auth, cleanedEmail);
      Alert.alert(
        "Correo enviado",
        "Se ha enviado un correo para restablecer tu contraseña.",
      );
    } catch (error: any) {
      if (error?.code === "auth/user-not-found") {
        Alert.alert(
          "No encontrado",
          "No existe ninguna cuenta registrada con este correo.",
        );
      } else {
        Alert.alert("Error", "No se pudo enviar el correo de recuperación.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    isLoading,
    handleLoginPress,
    handleForgotPassword,
  };
};
