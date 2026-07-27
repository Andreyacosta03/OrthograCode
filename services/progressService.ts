import { db } from "@/firebase/firebaseConfig";
import {
  collection,
  doc,
  getCountFromServer,
  getDoc,
  getDocs,
} from "firebase/firestore";

// Structure of a daily video object fetched from Firestore
export interface VideoData {
  title: string;
  subtitle: string;
  videoUrl: string;
  imageUrl: string;
  badgeText: string;
}

// Structure of user progress calculations for the stats screen
export interface ReportStats {
  completedCount: number;
  perfectCount: number;
  averageScore: number;
  totalExercises: number;
}

// Calculates a unique document ID from 1 to totalVideos based on the current day of the year
export const getDailyVideoId = (totalVideos: number): string => {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  const oneDay = 1000 * 60 * 60 * 24;

  // Convert the millisecond difference into current day number (1-365/366)
  const dayOfYear = Math.floor(diff / oneDay);
  // Loop through available video indices sequentially using modulo math
  const videoIndex = (dayOfYear % totalVideos) + 1;

  return String(videoIndex);
};

// Retrieves the video data assigned to today, falling back to video "1" if not found
export const fetchDailyVideoData = async (
  totalVideos: number,
): Promise<VideoData | null> => {
  const dailyId = getDailyVideoId(totalVideos);
  const docRef = doc(db, "videos", dailyId);
  const docSnap = await getDoc(docRef);

  // Return today's specific video if it exists in the database
  if (docSnap.exists()) {
    return docSnap.data() as VideoData;
  }

  // Fallback: load the first video in the collection if the current index document is missing
  const defaultRef = doc(db, "videos", "1");
  const defaultSnap = await getDoc(defaultRef);
  return defaultSnap.exists() ? (defaultSnap.data() as VideoData) : null;
};

// Calculates overall completion metrics and scores for a specific user ID
export const fetchUserProgressStats = async (
  uid: string,
): Promise<ReportStats> => {
  // Get the absolute total number of available exercises in the entire system
  const exercisesColl = collection(db, "exercises");
  const totalExSnap = await getCountFromServer(exercisesColl);
  const totalExercises = totalExSnap.data().count;

  // Fetch all exercise progression entries logged for this specific user
  const progressSnap = await getDocs(
    collection(db, "users", uid, "user_progress"),
  );

  let totalScore = 0;
  let perfectCount = 0;
  const completedCount = progressSnap.size;

  // Aggregate total score and count perfect scores of 100%
  progressSnap.forEach((doc) => {
    const score = doc.data().score || 0;
    totalScore += score;
    if (score === 100) perfectCount++;
  });

  // Calculate the average score across completed exercises to avoid dividing by zero
  const averageScore =
    completedCount > 0 ? Math.round(totalScore / completedCount) : 0;

  return {
    completedCount,
    perfectCount,
    averageScore,
    totalExercises,
  };
};
