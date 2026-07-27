import { useProgress } from "@/hooks/useProgress";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import {
  ActivityIndicator,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Progress() {
  // Get safe area paddings to prevent content overlapping with physical notches or camera cutouts
  const insets = useSafeAreaInsets();

  // Extract custom state management and event handlers from the hook
  const { isLoading, stats, video, progressPercentage, handleWatchVideo } =
    useProgress();

  // Render a full-screen loading spinner while remote data is being fetched
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2457D6" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Dynamic padding wrapper using safe area offsets */}
      <View style={[{ paddingTop: insets.top + 20, flex: 1 }]}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Progress Path Section */}
          <Text style={styles.sectionTitle}>Resumen de Aprendizaje</Text>
          <View style={styles.card}>
            <View style={styles.progressHeader}>
              <View style={styles.headerLabelRow}>
                <View
                  style={[styles.miniIconBox, { backgroundColor: "#E0E7FF" }]}
                >
                  <MaterialCommunityIcons
                    name="trophy-outline"
                    size={16}
                    color="#2457D6"
                  />
                </View>
                <Text style={styles.progressMainText}>Tu Ruta de Maestría</Text>
              </View>
              <Text style={styles.progressPercentText}>
                {Math.round(progressPercentage)}%
              </Text>
            </View>

            {/* Custom linear progress indicator */}
            <View style={styles.progressBarBackground}>
              <View
                style={[
                  styles.progressBarFill,
                  // Enforces a minimum width of 5% so the bar remains visible even at 0%
                  { width: `${Math.max(progressPercentage, 5)}%` },
                ]}
              />
            </View>
            <Text style={styles.progressSubtext}>
              Has completado {stats.completedCount} de {stats.totalExercises}{" "}
              ejercicios.
            </Text>
          </View>

          {/* Performance Statistics Section */}
          <Text style={styles.sectionTitle}>Rendimiento Analítico</Text>

          {/* Main Average Score KPI */}
          <View style={[styles.card, styles.heroCard]}>
            <View style={styles.heroRow}>
              <View style={[styles.iconBox, { backgroundColor: "#FFF7ED" }]}>
                <MaterialCommunityIcons
                  name="calculator"
                  size={20}
                  color="#F59E0B"
                />
              </View>
              <View style={styles.heroTextContainer}>
                <Text style={styles.statLabel}>Puntaje Promedio General</Text>
                <Text style={[styles.heroStatValue, { color: "#F59E0B" }]}>
                  {stats.averageScore}%
                </Text>
              </View>
            </View>
          </View>

          {/* Side-by-side secondary metrics row */}
          <View style={styles.compactRow}>
            {/* Perfect scores counter */}
            <View style={[styles.card, styles.compactGridBox]}>
              <View style={styles.compactHeader}>
                <View
                  style={[styles.iconBoxMini, { backgroundColor: "#E6F4EA" }]}
                >
                  <Ionicons name="star" size={14} color="#10B981" />
                </View>
                <Text style={[styles.compactValue, { color: "#10B981" }]}>
                  {stats.perfectCount}
                </Text>
              </View>
              <Text style={styles.compactLabel}>Lecciones Perfectas</Text>
            </View>

            {/* Daily streak progress counter */}
            <View style={[styles.card, styles.compactGridBox]}>
              <View style={styles.compactHeader}>
                <View
                  style={[styles.iconBoxMini, { backgroundColor: "#F3F4F6" }]}
                >
                  <Ionicons name="flame" size={14} color="#EF4444" />
                </View>
                <Text style={styles.compactValue}>{stats.completedCount}</Text>
              </View>
              <Text style={styles.compactLabel}>Días de racha</Text>
            </View>
          </View>

          {/* Today's Recommended Media Component */}
          <Text style={styles.sectionTitle}>Contenido Recomendado</Text>
          <TouchableOpacity
            activeOpacity={0.9}
            style={styles.videoCardContainer}
            onPress={handleWatchVideo}
          >
            {/* Display the video cover thumbnail as card background */}
            <ImageBackground
              source={{ uri: video?.imageUrl || "" }}
              style={styles.videoBackground}
              imageStyle={{ borderRadius: 16 }}
            >
              {/* Semi-transparent dark layer overlay to keep text readable */}
              <View style={styles.darkOverlay}>
                <View style={styles.playButton}>
                  <Ionicons
                    name="play"
                    size={22}
                    color="#FFFFFF"
                    style={{ marginLeft: 3 }}
                  />
                </View>

                {/* Overlaid video metadata */}
                <View style={styles.videoTextContainer}>
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{video?.badgeText}</Text>
                  </View>
                  <Text style={styles.videoTitle}>{video?.title}</Text>
                  <Text style={styles.videoSubtitle}>{video?.subtitle}</Text>
                </View>
              </View>
            </ImageBackground>
          </TouchableOpacity>

          {/* Motivational banner adapted dynamically to user progress */}
          <View style={styles.messageCard}>
            <View style={styles.motivationIconBox}>
              <MaterialCommunityIcons
                name="rocket-launch"
                size={20}
                color="#2457D6"
              />
            </View>
            <View style={styles.messageTextContainer}>
              <Text style={styles.messageTitle}>
                {progressPercentage === 100
                  ? "¡Nivel Máximo Alcanzado!"
                  : "Impulsa tu Potencial"}
              </Text>
              <Text style={styles.messageSubtitle}>
                Cada ejercicio completado refina tu precisión en la plataforma.
              </Text>
            </View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFF" },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFF",
  },
  scrollContent: { paddingBottom: 40 },
  sectionTitle: {
    fontSize: 13,
    color: "#2457D6",
    marginTop: 14,
    marginBottom: 8,
    paddingHorizontal: 20,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  card: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    borderRadius: 16,
    marginBottom: 12,
    padding: 16,
    shadowColor: "#2457D6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  headerLabelRow: { flexDirection: "row", alignItems: "center" },
  miniIconBox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  progressMainText: {
    fontSize: 15,
    color: "#4d5f84",
    fontWeight: "600",
    marginLeft: 8,
  },
  progressPercentText: { fontSize: 16, fontWeight: "600", color: "#2457D6" },
  progressBarBackground: {
    height: 8,
    backgroundColor: "#E0E7FF",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#2457D6",
    borderRadius: 4,
  },
  progressSubtext: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 8,
    fontWeight: "500",
  },
  heroCard: { paddingVertical: 14 },
  heroRow: { flexDirection: "row", alignItems: "center" },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  heroTextContainer: {
    marginLeft: 14,
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statLabel: { fontSize: 14, color: "#64748B", fontWeight: "500" },
  heroStatValue: { fontSize: 16, fontWeight: "600" },
  compactRow: { flexDirection: "row", paddingHorizontal: 12, marginBottom: 4 },
  compactGridBox: {
    flex: 1,
    marginHorizontal: 4,
    padding: 12,
    justifyContent: "space-between",
  },
  compactHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  iconBoxMini: {
    width: 26,
    height: 26,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  compactValue: { fontSize: 18, color: "#1C2434", fontWeight: "700" },
  compactLabel: { fontSize: 12, color: "#64748B", fontWeight: "500" },
  videoCardContainer: {
    marginHorizontal: 16,
    borderRadius: 16,
    height: 150,
    marginBottom: 14,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  videoBackground: { flex: 1, justifyContent: "flex-end" },
  darkOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.45)",
    padding: 16,
    justifyContent: "space-between",
  },
  playButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(36, 87, 214, 0.9)",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "flex-end",
  },
  videoTextContainer: { justifyContent: "flex-end" },
  badge: {
    backgroundColor: "#2457D6",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    alignSelf: "flex-start",
    marginBottom: 6,
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.4,
  },
  videoTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  videoSubtitle: {
    color: "rgba(255, 255, 255, 0.85)",
    fontSize: 12,
    marginTop: 2,
    fontWeight: "500",
  },
  messageCard: {
    backgroundColor: "#E0E7FF",
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
    borderWidth: 1,
    borderColor: "#C7D2FE",
  },
  motivationIconBox: {
    width: 36,
    height: 36,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  messageTextContainer: { marginLeft: 12, flex: 1 },
  messageTitle: { fontSize: 14, fontWeight: "700", color: "#4338CA" },
  messageSubtitle: {
    fontSize: 11,
    color: "#64748B",
    marginTop: 1,
    fontWeight: "500",
  },
});
