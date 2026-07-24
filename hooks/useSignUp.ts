import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert } from "react-native";

// Firebase Services
import { auth, db } from "@/firebase/firebaseConfig";
import { createUserWithEmailAndPassword, deleteUser } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

const isValidEmail = (text: string) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(text);
};

export const useSignUp = () => {
  const router = useRouter();

  // Local state for user registration inputs
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Validates inputs, creates user account, and stores profile data in Firestore
  const handleSignupPress = async () => {
    const cleanedEmail = email.trim();
    const cleanedName = fullName.trim();

    if (!cleanedName || !cleanedEmail || !password) {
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
    let userCredential;
    try {
      userCredential = await createUserWithEmailAndPassword(
        auth,
        cleanedEmail,
        password,
      );

      // Create user profile document in Firestore with additional info
      await setDoc(doc(db, "users", userCredential.user.uid), {
        nombre: cleanedName,
        email: cleanedEmail,
        createdAt: new Date().toISOString(),
      });

      router.replace("/(tabs)");
    } catch (error: any) {
      if (userCredential?.user) {
        try {
          await deleteUser(userCredential.user);
        } catch (deleteError) {
          console.error(
            "Error crítico: No se pudo limpiar el usuario",
            deleteError,
          );
        }
      }

      // Specific firebase error codes
      if (error?.code === "auth/email-already-in-use") {
        Alert.alert("Correo en uso", "Este correo ya está registrado.");
      } else if (error?.code === "auth/invalid-email") {
        Alert.alert("Correo inválido", "Revisa el formato del correo.");
      } else if (error?.code === "auth/weak-password") {
        Alert.alert("Contraseña insegura", "Usa una contraseña más larga.");
      } else if (error?.code === "permission-denied") {
        Alert.alert(
          "Error de permisos",
          "No tienes autorización para registrar tus datos.",
        );
      } else {
        Alert.alert("Error", "No se pudo crear la cuenta. Inténtalo de nuevo.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return {
    fullName,
    setFullName,
    email,
    setEmail,
    password,
    setPassword,
    isLoading,
    handleSignupPress,
  };
};
