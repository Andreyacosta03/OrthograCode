import { useProfile } from "@/hooks/useProfile";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Profile() {
  // SafeAreaInsets
  const insets = useSafeAreaInsets();

  //Local state and business logic managed by the useProfile hook
  const {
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
  } = useProfile();

  return (
    <View style={styles.container}>
      <View style={[{ paddingTop: insets.top + 35, flex: 1 }]}>
        {/* Botón de Logout */}
        <TouchableOpacity
          style={[styles.headerLogoutButton, { paddingTop: insets.top + 10 }]}
          activeOpacity={0.7}
          onPress={handleLogout}
        >
          <Ionicons name="log-out-outline" size={24} color="#EF4444" />
        </TouchableOpacity>

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Avatar Section */}
          <View style={styles.profileSection}>
            <TouchableOpacity
              style={styles.avatarContainer}
              onPress={handlePickAndUploadImage}
              disabled={isLoading}
              activeOpacity={0.8}
            >
              {isLoading ? (
                <ActivityIndicator size="large" color="#2457D6" />
              ) : photoUrl ? (
                <Image source={{ uri: photoUrl }} style={styles.avatar} />
              ) : (
                <View style={[styles.avatar, styles.fallbackAvatar]}>
                  <Text style={styles.avatarLetter}>
                    {name?.charAt(0).toUpperCase()}
                  </Text>
                </View>
              )}

              {!isLoading && (
                <View style={styles.editBadge}>
                  <Ionicons name="camera" size={14} color="#FFF" />
                </View>
              )}
            </TouchableOpacity>

            <Text style={styles.userName} numberOfLines={1}>
              {name}
            </Text>
            <View style={styles.activeBadge}>
              <Text style={styles.activeBadgeText}>Estudiante Activo</Text>
            </View>
          </View>

          {/* Personal information card */}
          <Text style={styles.sectionTitle}>Información Personal</Text>
          <View style={styles.card}>
            <View style={styles.item}>
              <View style={{ flex: 1 }}>
                <Text style={styles.label}>Nombre Completo</Text>
                {isEditing ? (
                  <TextInput
                    style={styles.input}
                    value={newName}
                    onChangeText={setNewName}
                    autoFocus
                    onBlur={handleUpdateName}
                  />
                ) : (
                  <Text style={styles.value}>{name}</Text>
                )}
              </View>

              <TouchableOpacity
                style={styles.inlineActionBtn}
                onPress={() =>
                  isEditing ? handleUpdateName() : setIsEditing(true)
                }
              >
                <Ionicons
                  name={isEditing ? "checkmark-circle" : "pencil-outline"}
                  size={18}
                  color={isEditing ? "#4CAF50" : "#2457D6"}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.divider} />

            <View style={styles.item}>
              <View style={{ flex: 1 }}>
                <Text style={styles.label}>Correo Electrónico</Text>
                <Text style={styles.value}>{user?.email}</Text>
              </View>
              <Ionicons name="mail-outline" size={18} color="#2457D6" />
            </View>
          </View>

          {/* Security and Support card */}
          <Text style={styles.sectionTitle}>Seguridad y Privacidad</Text>
          <View style={styles.card}>
            <TouchableOpacity
              style={styles.menuRow}
              activeOpacity={0.7}
              onPress={handleChangePassword}
            >
              <View style={styles.menuLeft}>
                <View style={styles.iconBox}>
                  <Ionicons
                    name="lock-closed-outline"
                    size={18}
                    color="#2457D6"
                  />
                </View>
                <Text style={styles.menuText}>Cambiar contraseña</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#2457D6" />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.menuRow} activeOpacity={0.7}>
              <View style={styles.menuLeft}>
                <View style={styles.iconBox}>
                  <Ionicons
                    name="shield-checkmark-outline"
                    size={18}
                    color="#2457D6"
                  />
                </View>
                <Text style={styles.menuText}>Política de privacidad</Text>
              </View>
              <Ionicons name="open-outline" size={16} color="#2457D6" />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.menuRow} activeOpacity={0.7}>
              <View style={styles.menuLeft}>
                <View style={styles.iconBox}>
                  <Ionicons
                    name="help-circle-outline"
                    size={18}
                    color="#2457D6"
                  />
                </View>
                <Text style={styles.menuText}>Centro de ayuda</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#2457D6" />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  headerLogoutButton: {
    position: "absolute",
    right: 20,
    padding: 8,
  },
  profileSection: {
    alignItems: "center",
    marginBottom: 28,
  },
  avatarContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
  },
  avatar: {
    width: "100%",
    height: "100%",
    borderRadius: 48,
  },
  fallbackAvatar: {
    backgroundColor: "#DCE4FF",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarLetter: {
    fontSize: 34,
    color: "#2457D6",
    fontWeight: "700",
  },
  editBadge: {
    position: "absolute",
    right: 0,
    bottom: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#2457D6",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2.5,
    borderColor: "#F0F4FF",
  },
  userName: {
    marginTop: 16,
    fontSize: 22,
    fontWeight: "700",
    color: "#1C2434",
    paddingHorizontal: 24,
  },
  activeBadge: {
    backgroundColor: "#E0E7FF",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginTop: 2,
    borderWidth: 1,
    borderColor: "#C7D2FE",
  },
  activeBadgeText: {
    color: "#4338CA",
    fontSize: 12,
    fontWeight: "700",
  },
  sectionTitle: {
    fontSize: 13,
    color: "#2457D6",
    marginBottom: 8,
    paddingHorizontal: 20,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    borderRadius: 16,
    marginBottom: 24,
    paddingVertical: 4,
    shadowColor: "#2457D6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  label: {
    fontSize: 12,
    color: "#64748B",
    marginBottom: 4,
    fontWeight: "500",
  },
  value: {
    fontSize: 15,
    color: "#1C2434",
    fontWeight: "600",
  },
  input: {
    fontSize: 15,
    color: "#1C2434",
    fontWeight: "600",
    borderBottomWidth: 1.5,
    borderBottomColor: "#2457D6",
    paddingBottom: 2,
  },
  inlineActionBtn: {
    padding: 4,
  },
  divider: {
    height: 1,
    backgroundColor: "#E0E7FF",
    marginHorizontal: 18,
  },
  menuRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#E0E7FF",
    justifyContent: "center",
    alignItems: "center",
  },
  menuText: {
    marginLeft: 14,
    fontSize: 15,
    color: "#1C2434",
    fontWeight: "600",
  },
});
