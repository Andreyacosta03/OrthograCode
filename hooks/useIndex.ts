import { useFocusEffect } from "expo-router";
// hooks/useHomeData.ts
import { db } from "@/firebase/firebaseConfig";
import { UserContext } from "@/utils/userContext";
import { collection, getDocs } from "firebase/firestore";
import { useCallback, useContext, useState } from "react";
import { Alert } from "react-native";

export function useHomeData() {
  const [searchText, setSearchText] = useState("");
  const [exercises, setExercises] = useState<any[]>([]);
  const [completedStats, setCompletedStats] = useState<{
    [key: string]: number;
  }>({});
  const [isLoading, setIsLoading] = useState(false);

  const { name, user, photoUrl } = useContext(UserContext);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;
      const fetchData = async () => {
        if (exercises.length === 0) {
          setIsLoading(true);
        }

        try {
          // Get exercises
          const exercisesQuery = await getDocs(collection(db, "exercises"));
          if (!isActive) return;
          const exerciseData = exercisesQuery.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));
          setExercises(exerciseData);

          // Get user progress
          if (user?.uid) {
            const userProgress = await getDocs(
              collection(db, "users", user.uid, "user_progress"),
            );
            if (!isActive) return;
            const scoresByExerciseId: { [key: string]: number } = {};
            userProgress.forEach((doc) => {
              scoresByExerciseId[doc.id] = doc.data().score || 0;
            });
            setCompletedStats(scoresByExerciseId);
          }
        } catch (error) {
          if (isActive) {
            console.error("Error al cargar datos:", error);
            Alert.alert(
              "Error",
              "Ha ocurrido un error, por favor intente nuevamente",
              [{ text: "Reintentar", onPress: () => fetchData() }],
            );
          }
        } finally {
          if (isActive) {
            setIsLoading(false);
          }
        }
      };

      fetchData();
      return () => {
        isActive = false;
      };
    }, [user?.uid, exercises.length]),
  );

  // Search input
  const filteredExercises = exercises.filter((exercise) =>
    exercise.topic?.toLowerCase().includes(searchText.toLowerCase()),
  );

  return {
    name,
    photoUrl,
    searchText,
    setSearchText,
    filteredExercises,
    completedStats,
    isLoading,
  };
}
