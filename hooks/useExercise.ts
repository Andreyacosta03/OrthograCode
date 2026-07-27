import { UserContext } from "@/utils/userContext";
import { useRouter } from "expo-router";
import { useCallback, useContext, useEffect, useState } from "react";
import { Alert } from "react-native";
import {
  ExerciseData,
  ExerciseItem,
  fetchExerciseById,
  saveUserProgress,
} from "../services/exerciseService";

// Structure for keeping track of incorrect answers in the results summary
export interface QuizError {
  question: string;
  userAnswer: string;
  correctAnswer: string;
}

// Structure of final results calculated at the end of the session
export interface QuizResults {
  score: number;
  total: number;
  errors: QuizError[];
}

export const useExercise = (id: string | undefined) => {
  const router = useRouter();
  const { user } = useContext(UserContext);

  // States to manage current loading status and the loaded exercise data
  const [isLoading, setIsLoading] = useState(true);
  const [exercise, setExercise] = useState<ExerciseData | null>(null);

  // Navigation and selection states for the active question slide
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userSelection, setUserSelection] = useState("");

  // Map to store user answers per question index: e.g., { 0: "option_a", 1: "option_c" }
  const [answersMap, setAnswersMap] = useState<Record<number, string>>({});

  // States to handle instant feedback rendering and helper toggles
  const [isChecked, setIsChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showHelpContent, setShowHelpContent] = useState(false);

  // States for final processing metrics and database write lock
  const [results, setResults] = useState<QuizResults | null>(null);
  const [saving, setSaving] = useState(false);

  // Derived properties helper to ease reading variables inside components
  const items = exercise?.items || [];
  const currentItem: ExerciseItem | undefined = items[currentIndex];
  const progress =
    items.length > 0 ? ((currentIndex + 1) / items.length) * 100 : 0;

  const loadExercise = useCallback(async () => {
    if (!id) {
      setIsLoading(false);
      return;
    }
    try {
      const data = await fetchExerciseById(id);
      if (data) setExercise(data);
    } catch (error) {
      console.error("Error fetching exercise:", error);
      Alert.alert(
        "Error",
        "Ha ocurrido un error, por favor intente nuevamente",
        [{ text: "Reintentar", onPress: () => loadExercise() }],
      );
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  // Loads the exercise structure from Firestore using the passed ID parameter
  useEffect(() => {
    loadExercise();
  }, [loadExercise]);

  // Validates user selection against the correct answer of the current slide
  const handleCheck = () => {
    if (!userSelection || !currentItem) return;

    // Handles fallback fields 'answer' or 'correct' and normalizes string casing/spacing
    const correctValue = (currentItem.answer || currentItem.correct || "")
      .toString()
      .toLowerCase()
      .trim();

    const isRight = userSelection.toLowerCase().trim() === correctValue;
    setIsCorrect(isRight);
    setIsChecked(true);
    setShowHelpContent(false);

    // Log selected answer inside answers map for final score calculation
    setAnswersMap((prev) => ({ ...prev, [currentIndex]: userSelection }));
  };

  // Tallies scores, builds incorrect list, and writes progress to Firestore
  const finalizeQuiz = async (finalAnswers: Record<number, string>) => {
    if (!id || !exercise) return;

    let correctCount = 0;
    const errors: QuizError[] = [];

    // Evaluate answers step by step
    items.forEach((item, idx) => {
      const uAns = (finalAnswers[idx] || "").trim().toLowerCase();
      const cAns = (item.answer || item.correct || "").toLowerCase().trim();

      if (uAns === cAns) {
        correctCount += 1;
      } else {
        errors.push({
          question: item.text || item.q || "",
          userAnswer: uAns || "Vacío",
          correctAnswer: item.answer || item.correct || "",
        });
      }
    });

    const totalScore = 100;
    const pointsPerQuestion = totalScore / items.length;

    const score =
      correctCount === items.length
        ? totalScore
        : Math.round(correctCount * pointsPerQuestion * 100) / 100;

    setResults({ score, total: totalScore, errors });
    setShowModal(true);

    // Save calculation payloads back to Firestore under the current user's uid
    if (user?.uid) {
      setSaving(true);
      try {
        await saveUserProgress(user.uid, {
          exerciseId: id,
          exerciseTitle: exercise.topic || "Sin título",
          category: exercise.category || "General",
          score,
          totalScore,
        });
      } catch (error) {
        console.error("Error saving progress:", error);
        Alert.alert(
          "Error al guardar",
          "No se pudo guardar tu progreso en la base de datos. ¿Deseas reintentar?",
          [
            { text: "Cancelar", style: "cancel" },
            {
              text: "Reintentar",
              onPress: () => finalizeQuiz(finalAnswers),
            },
          ],
        );
      } finally {
        setSaving(false);
      }
    }
  };

  // Transition helper to move to next item index or trigger session completion
  const handleNext = async () => {
    if (currentIndex < items.length - 1) {
      // Clear interactive states to receive clean input in next slide
      setCurrentIndex((prev) => prev + 1);
      setUserSelection("");
      setIsChecked(false);
      setIsCorrect(false);
      setShowHelpContent(false);
    } else {
      // End of questions list, process entire answer sequence
      await finalizeQuiz(answersMap);
    }
  };

  return {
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
  };
};
