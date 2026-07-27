import { db } from "@/firebase/firebaseConfig";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";

// Structure of an individual question or item within an exercise
export interface ExerciseItem {
  id?: string;
  text?: string;
  q?: string;
  answer?: string;
  correct?: string;
  options: any[];
  help?: string;
}

// Structure of the complete exercise document retrieved from the database
export interface ExerciseData {
  category?: string;
  topic?: string;
  instructions?: string;
  help?: string;
  items: ExerciseItem[];
}

// Structure of the data payload required to log a user's exercise completion
export interface ProgressPayload {
  exerciseId: string;
  exerciseTitle: string;
  category: string;
  score: number;
  totalScore: number;
}

// Retrieves a specific exercise document from the "exercises" collection by its ID
export const fetchExerciseById = async (
  id: string,
): Promise<ExerciseData | null> => {
  const docRef = doc(db, "exercises", id);
  const docSnap = await getDoc(docRef);

  // Return the raw exercise data cast to the ExerciseData structure if found
  if (docSnap.exists()) {
    return docSnap.data() as ExerciseData;
  }
  return null;
};

// Saves or updates a user's completion record for a specific exercise in their user subcollection
export const saveUserProgress = async (
  uid: string,
  data: ProgressPayload,
): Promise<void> => {
  // Path points to a nested document inside the user's progress subcollection
  const progressRef = doc(db, "users", uid, "user_progress", data.exerciseId);

  // Write or update the document, adding a server-side timestamp and using merge to prevent overwrites
  await setDoc(
    progressRef,
    {
      ...data,
      completedAt: serverTimestamp(),
    },
    { merge: true },
  );
};
