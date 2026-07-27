import { useExercise } from "@/hooks/useExercise";
import { MaterialIcons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import {
  ActivityIndicator,
  Modal,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Consistent color palette for the application UI
const Colors = {
  primary: "#003fb1",
  onPrimary: "#ffffff",
  secondaryContainer: "#82f5c1",
  onSecondaryContainer: "#00714e",
  background: "#f7f9fb",
  surface: "#F8FAFC",
  outlineVariant: "#e0e3e5",
  onSurfaceVariant: "#434654",
  onSurface: "#191c1e",
  primaryContainer: "#1a56db",
  error: "#ef4444",
  success: "#22c55e",
  helpSurface: "#eef2ff",
};

export default function Exercise_Template() {
  const insets = useSafeAreaInsets(); // Screen inset adjustments for device notches
  const { id } = useLocalSearchParams(); // Retrieve the exercise ID from route params

  // Consume business logic and state from the custom hook
  const {
    isLoading,
    exercise,
    items,
    currentItem,
    currentIndex,
    progress,
    userSelection,
    setUserSelection,
    isChecked,
    isCorrect,
    showHelpContent,
    setShowHelpContent,
    showModal,
    setShowModal,
    results,
    saving,
    handleCheck,
    handleNext,
    router,
  } = useExercise(id as string | undefined);

  // 1. Loading state while fetching exercise data
  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  // Prevent rendering if no active question item is loaded yet
  if (!currentItem) return null;

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor="transparent"
        translucent
      />

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
      >
        {/* 2. Progress Bar and Counter (e.g., 3/10) */}
        <View style={styles.progressSection}>
          <View style={styles.progressInfo}>
            <Text style={styles.labelSmall}>Lección: {exercise?.category}</Text>
            <Text
              style={[
                styles.labelSmall,
                { color: Colors.primary, fontWeight: "700" },
              ]}
            >
              {currentIndex + 1}/{items.length}
            </Text>
          </View>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
          </View>
        </View>

        {/* 3. Question Area & Instructions */}
        <View style={styles.questionArea}>
          <Text style={styles.instructionText}>{exercise?.instructions}</Text>
          <Text style={styles.mainQuestion}>¿Cuál es la forma correcta?</Text>
          <View style={styles.sentenceCard}>
            <Text style={styles.sentenceText}>
              {currentItem.text || currentItem.q}
            </Text>
          </View>
        </View>

        {/* 4. List of Selectable Options */}
        <View style={styles.optionsContainer}>
          {currentItem.options.map((option: any, index: number) => {
            const optionValue = option.id || option;
            const isSelected = userSelection === optionValue;

            return (
              <TouchableOpacity
                key={index}
                disabled={isChecked} // Disable option clicks once the answer has been checked
                onPress={() => {
                  setUserSelection(optionValue);
                  setShowHelpContent(false);
                }}
                style={[
                  styles.optionButton,
                  isSelected && styles.optionButtonActive,
                  isChecked &&
                    isSelected && {
                      // Dynamic feedback colors (Green for correct / Red for incorrect)
                      borderColor: isCorrect ? Colors.success : Colors.error,
                      backgroundColor: isCorrect ? "#f0fdf4" : "#fef2f2",
                    },
                ]}
              >
                <View style={styles.optionLeft}>
                  {/* Option letter badge (A, B, C...) */}
                  <View
                    style={[
                      styles.optionBadge,
                      isSelected ? styles.badgeActive : styles.badgeInactive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.badgeText,
                        isSelected && { color: Colors.onPrimary },
                      ]}
                    >
                      {String.fromCharCode(65 + index)}
                    </Text>
                  </View>
                  <Text style={styles.optionLabel}>
                    {option.label || option}
                  </Text>
                </View>

                {/* Selection indicator (Radio Button icon) */}
                <MaterialIcons
                  name={
                    isSelected
                      ? "radio-button-checked"
                      : "radio-button-unchecked"
                  }
                  size={24}
                  color={isSelected ? Colors.primary : "#737686"}
                />
              </TouchableOpacity>
            );
          })}
        </View>

        {/* 5. Hint Section (Visible if requested and before checking) */}
        {showHelpContent && !isChecked && (
          <View style={styles.helpCardInline}>
            <View style={styles.helpHeaderInline}>
              <MaterialIcons
                name="lightbulb"
                size={18}
                color={Colors.primary}
              />
              <Text style={styles.helpTitleInline}>PISTA DIDÁCTICA</Text>
            </View>
            <Text style={styles.helpTextInline}>
              {currentItem.help ||
                exercise?.help ||
                "Analiza la posición de la sílaba tónica."}
            </Text>
          </View>
        )}

        {/* 6. Feedback Banner (Shows after checking the answer) */}
        {isChecked && (
          <View
            style={[
              styles.feedbackBox,
              { backgroundColor: isCorrect ? "#f0fdf4" : "#fef2f2" },
            ]}
          >
            <MaterialIcons
              name={isCorrect ? "check-circle" : "cancel"}
              size={20}
              color={isCorrect ? Colors.success : Colors.error}
            />
            <Text
              style={[
                styles.feedbackText,
                {
                  color: isCorrect ? Colors.onSecondaryContainer : Colors.error,
                },
              ]}
            >
              {isCorrect
                ? "¡Excelente trabajo!"
                : `Incorrecto. Era: ${currentItem.answer || currentItem.correct}`}
            </Text>
          </View>
        )}
      </ScrollView>

      {/* 7. Footer Actions (Help toggle and Check/Next/Finish button) */}
      <View style={styles.footerActions}>
        <TouchableOpacity
          style={styles.helpButton}
          onPress={() => setShowHelpContent(!showHelpContent)}
          disabled={isChecked}
        >
          <MaterialIcons
            name={showHelpContent ? "lightbulb" : "lightbulb-outline"}
            size={22}
            color={Colors.primary}
          />
          <Text style={styles.helpText}>AYUDA</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.checkButton,
            (!userSelection || saving) && { opacity: 0.5 },
          ]}
          disabled={!userSelection || saving}
          onPress={isChecked ? handleNext : handleCheck}
        >
          <Text style={styles.checkButtonText}>
            {isChecked
              ? currentIndex === items.length - 1
                ? "FINALIZAR"
                : "CONTINUAR"
              : "COMPROBAR"}
          </Text>
          <MaterialIcons
            name="arrow-forward"
            size={20}
            color={Colors.onPrimary}
          />
        </TouchableOpacity>
      </View>

      {/* 8. Final Results Modal (Score, totals, and error review) */}
      <Modal visible={showModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalHeaderTitle}>Resultados</Text>

            {/* Score Display */}
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Puntaje</Text>
                <Text style={styles.statValue}>{results?.score}</Text>
              </View>
              <View
                style={[
                  styles.statItem,
                  { borderLeftWidth: 1, borderColor: "#e2e8f0" },
                ]}
              >
                <Text style={styles.statLabel}>Total</Text>
                <Text style={styles.statValue}>{results?.total}</Text>
              </View>
            </View>

            <Text style={styles.feedbackTitle}>Revisión de errores:</Text>

            {/* List of incorrect answers */}
            <ScrollView
              style={styles.errorList}
              showsVerticalScrollIndicator={false}
            >
              {results && results.errors.length > 0 ? (
                results.errors.map((error, idx) => (
                  <View key={idx} style={styles.errorItem}>
                    <View style={styles.errorHeader}>
                      <MaterialIcons
                        name="error-outline"
                        size={16}
                        color={Colors.error}
                      />
                      <Text style={styles.errorQuestionText} numberOfLines={1}>
                        {error.question}
                      </Text>
                    </View>
                    <View style={styles.errorDetails}>
                      <Text style={styles.errorTextItem}>
                        Tu respuesta:{" "}
                        <Text style={styles.wrongText}>{error.userAnswer}</Text>
                      </Text>
                      <Text style={styles.errorTextItem}>
                        Correcta:{" "}
                        <Text style={styles.correctTextBold}>
                          {error.correctAnswer}
                        </Text>
                      </Text>
                    </View>
                  </View>
                ))
              ) : (
                // Perfect score celebration state
                <View style={styles.perfectScoreContainer}>
                  <MaterialIcons
                    name="stars"
                    size={40}
                    color={Colors.success}
                  />
                  <Text style={styles.perfectScoreText}>
                    ¡Perfecto! Dominas este tema.
                  </Text>
                </View>
              )}
            </ScrollView>

            {/* Close button to exit review and navigate back */}
            <TouchableOpacity
              onPress={() => {
                setShowModal(false);
                router.back();
              }}
              style={[styles.finishBtn, { marginTop: 15 }]}
            >
              <Text style={styles.finishBtnText}>Finalizar Revisión</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  content: { flex: 1, backgroundColor: Colors.background },
  scrollContent: {
    paddingTop: 10,
    paddingHorizontal: 20,
    flexGrow: 1,
  },
  progressSection: { marginTop: 20, marginBottom: 30 },
  progressInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  labelSmall: { fontSize: 14, color: Colors.onSurfaceVariant },
  progressBarBg: {
    height: 12,
    backgroundColor: "#e6e8ea",
    borderRadius: 6,
    overflow: "hidden",
  },
  progressBarFill: { height: "100%", backgroundColor: Colors.primary },
  questionArea: { alignItems: "center", marginBottom: 24 },
  instructionText: {
    fontSize: 16,
    color: Colors.onSurfaceVariant,
    marginBottom: 8,
  },
  mainQuestion: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    color: Colors.onSurface,
  },
  sentenceCard: {
    marginTop: 24,
    padding: 24,
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
    width: "100%",
    elevation: 2,
  },
  sentenceText: {
    fontSize: 16,
    textAlign: "center",
    color: Colors.onSurface,
  },
  optionsContainer: { gap: 12 },
  optionButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.outlineVariant,
  },
  optionButtonActive: {
    borderColor: Colors.primary,
    borderWidth: 2,
    backgroundColor: "#f0f4ff",
  },
  optionLeft: { flexDirection: "row", alignItems: "center" },
  optionBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  badgeInactive: { backgroundColor: "#eceef0" },
  badgeActive: { backgroundColor: Colors.primary },
  badgeText: {
    fontWeight: "bold",
    color: Colors.onSurfaceVariant,
  },
  optionLabel: { fontSize: 18, color: Colors.onSurface },
  helpCardInline: {
    marginTop: 20,
    padding: 16,
    backgroundColor: Colors.helpSurface,
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
  },
  helpHeaderInline: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
    gap: 8,
  },
  helpTitleInline: {
    fontSize: 12,
    fontWeight: "900",
    color: Colors.primary,
    letterSpacing: 0.5,
  },
  helpTextInline: {
    fontSize: 14,
    color: "#1e3a8a",
    lineHeight: 22,
    fontWeight: "500",
  },
  footerActions: {
    backgroundColor: Colors.surface,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  checkButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    minWidth: 160,
    justifyContent: "center",
  },
  checkButtonText: {
    color: Colors.onPrimary,
    fontWeight: "700",
    letterSpacing: 1,
    marginRight: 8,
  },
  helpButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFD54F",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  helpText: { color: Colors.primary, fontWeight: "700", marginLeft: 6 },
  feedbackBox: {
    marginTop: 20,
    padding: 16,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  feedbackText: { fontSize: 16, fontWeight: "600", flex: 1 },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalContent: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 24,
    maxHeight: "85%",
  },
  modalHeaderTitle: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#1e293b",
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 20,
    paddingVertical: 15,
    backgroundColor: "#f8fafc",
    borderRadius: 16,
  },
  statItem: { flex: 1, alignItems: "center" },
  statLabel: {
    fontSize: 12,
    color: "#64748b",
    textTransform: "uppercase",
    fontWeight: "600",
  },
  statValue: { fontSize: 28, fontWeight: "bold", color: Colors.primary },
  feedbackTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#64748b",
    marginBottom: 12,
    textTransform: "uppercase",
  },
  errorList: { maxHeight: 300, marginBottom: 10 },
  errorItem: {
    backgroundColor: "#fef2f2",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#fee2e2",
  },
  errorHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 5,
  },
  errorQuestionText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1e293b",
    flex: 1,
  },
  errorDetails: { paddingLeft: 22 },
  errorTextItem: { fontSize: 13, color: "#475569" },
  wrongText: { color: Colors.error, textDecorationLine: "line-through" },
  correctTextBold: { color: Colors.success, fontWeight: "700" },
  perfectScoreContainer: { alignItems: "center", padding: 30, gap: 10 },
  perfectScoreText: {
    color: Colors.onSecondaryContainer,
    fontWeight: "700",
    fontSize: 16,
    textAlign: "center",
  },
  finishBtn: {
    backgroundColor: Colors.primary,
    padding: 18,
    borderRadius: 16,
    alignItems: "center",
    elevation: 2,
  },
  finishBtnText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
