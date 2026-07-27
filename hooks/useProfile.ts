import { UserContext } from "@/utils/userContext";
import * as ImagePicker from "expo-image-picker";
import { useContext, useState } from "react";
import { Alert } from "react-native";
import { uploadToCloudinary } from "../services/cloudinaryService";
import {
  logoutUser,
  requestPasswordReset,
  updateUserData,
} from "../services/userService";

// Custom hook to manage profile operations (user data, avatar, and password reset)
export const useProfile = () => {
  // Global user context state
  const { user, name, photoUrl, setPhotoUrl, setName } =
    useContext(UserContext);

  // Local UI states
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(name || "");
  const [isLoading, setIsLoading] = useState(false);

  // Show confirmation alert before logging out
  const handleLogout = () => {
    Alert.alert("Cerrar Sesión", "¿Estás seguro de que quieres salir?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Salir", style: "destructive", onPress: logoutUser },
    ]);
  };

  // Update user's display name in Firestore and local state
  const handleUpdateName = async () => {
    if (!user?.uid || !newName.trim()) return;
    try {
      await updateUserData(user.uid, { nombre: newName });
      setName(newName);
      setIsEditing(false);
    } catch (error) {
      console.error("Error al actualizar nombre:", error);
      Alert.alert(
        "Error",
        "No se pudo actualizar el nombre. Intentalo de nuevo mas tarde",
      );
    }
  };

  // Pick an image from gallery, upload to Cloudinary, and save URL to Firestore
  const handlePickAndUploadImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: false,
        aspect: [1, 1],
        quality: 0.7,
      });

      // Exit if user canceled selection or image is missing
      if (result.canceled || !result.assets?.[0]?.uri) return;

      setIsLoading(true);
      const secureUrl = await uploadToCloudinary(result.assets[0].uri);

      if (user?.uid) {
        await updateUserData(user.uid, { foto: secureUrl });
        setPhotoUrl(secureUrl);
        Alert.alert("Éxito", "Foto de perfil actualizada correctamente.");
      }
    } catch (error) {
      console.error("Error en la imagen:", error);
      Alert.alert(
        "Error",
        "No se pudo subir la imagen. Intentalo de nuevo mas tarde",
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Trigger password reset email via Firebase Auth
  const handleChangePassword = () => {
    if (!user?.email) return;

    Alert.alert("Restablecer", `Enviaremos un enlace a: ${user.email}`, [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Enviar",
        onPress: async () => {
          try {
            await requestPasswordReset(user.email!);
            Alert.alert("Enviado", "Revisa tu correo.");
          } catch (error) {
            Alert.alert(
              "Error",
              "No se pudo enviar el correo de recuperación. Intentalo de nuevo mas tarde",
            );
          }
        },
      },
    ]);
  };

  return {
    user,
    name,
    photoUrl,
    isEditing,
    newName,
    isLoading,
    setNewName,
    setIsEditing,
    handleLogout,
    handleUpdateName,
    handlePickAndUploadImage,
    handleChangePassword,
  };
};
