import { ExerciseCard } from "@/components/ExerciseCard";
import { useExitApp } from "@/hooks/useExitApp";
import { useHomeData } from "@/hooks/useIndex";
import { Ionicons } from "@expo/vector-icons";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
export default function Home() {
  // SafeAreaInsets
  const insets = useSafeAreaInsets();
  //Get exercise data
  const { name, setSearchText, filteredExercises, completedStats, isLoading } =
    useHomeData();
  //Custom hook to handle hardware back button press on Android devices
  useExitApp();

  return (
    <View style={styles.container}>
      <View style={[styles.appBar, { paddingTop: insets.top + 16 }]}>
        <View style={styles.appBarLeft}>
          <View style={styles.logoContainer}>
            <Ionicons name="code-slash" size={20} color="#FFFFFF" />
          </View>
          <Text style={styles.appBarTitle}>OrthograCode</Text>
        </View>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.welcomeSection}>
          <Text style={styles.greetingText}>
            Hola, {name?.split(" ")[0]} 👋
          </Text>
          <Text style={styles.subtitleText}>¿Qué quieres dominar hoy?</Text>
        </View>

        <View style={styles.searchContainer}>
          <Ionicons
            name="search-outline"
            size={20}
            color="#6B7280"
            style={styles.searchIcon}
          />
          <TextInput
            placeholder="Buscar temas de aprendizaje..."
            placeholderTextColor="#9CA3AF"
            onChangeText={setSearchText}
            style={styles.searchInput}
          />
        </View>

        <Text style={styles.sectionHeadline}>Módulos disponibles</Text>

        <View style={styles.modulesGrid}>
          {isLoading ? (
            <View style={styles.loadingWrapper}>
              <ActivityIndicator size="large" color="#2457D6" />
            </View>
          ) : (
            filteredExercises.map((exercise, index) => (
              <ExerciseCard
                key={exercise.id}
                exercise={exercise}
                index={index}
                userScore={completedStats[exercise.id]}
              />
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  centerScreen: {
    justifyContent: "center",
    alignItems: "center",
  },
  appBar: {
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
  },
  appBarLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  logoContainer: {
    backgroundColor: "#2457D6",
    padding: 8,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  appBarTitle: {
    marginLeft: 12,
    fontSize: 20,
    color: "#1A1C1E",
    letterSpacing: 0.15,
    fontWeight: "600",
  },
  profileIconButton: {
    padding: 4,
  },
  welcomeSection: {
    paddingHorizontal: 20,
    marginTop: 14,
    marginBottom: 16,
  },
  greetingText: {
    fontSize: 26,
    color: "#1A1C1E",
    fontWeight: "700",
    textAlign: "center",
  },
  subtitleText: {
    fontSize: 15,
    color: "#6B7280",
    marginTop: 4,
    textAlign: "center",
  },
  searchContainer: {
    flexDirection: "row",
    backgroundColor: "#F3F4F6",
    marginHorizontal: 16,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: "#1A1C1E",
  },
  sectionHeadline: {
    fontSize: 14,
    color: "#2457D6",
    marginBottom: 12,
    paddingHorizontal: 20,
    letterSpacing: 0.1,
    fontWeight: "600",
  },
  modulesGrid: {
    paddingHorizontal: 16,
    gap: 12,
  },
  loadingWrapper: {
    marginTop: 40,
    alignItems: "center",
  },
});
