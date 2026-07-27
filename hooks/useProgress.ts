import { UserContext } from "@/utils/userContext";
import { useFocusEffect } from "expo-router";
import { useCallback, useContext, useEffect, useState } from "react";
import { Alert, Linking } from "react-native";
import {
  fetchDailyVideoData,
  fetchUserProgressStats,
  ReportStats,
  VideoData,
} from "../services/progressService";

const TOTAL_VIDEOS = 10;

export const useProgress = () => {
  const { user } = useContext(UserContext);

  // Independent loading state trackers
  const [isVideoLoading, setIsVideoLoading] = useState(true);
  const [isStatsLoading, setIsStatsLoading] = useState(true);

  const [video, setVideo] = useState<VideoData | null>(null);
  const [stats, setStats] = useState<ReportStats>({
    completedCount: 0,
    perfectCount: 0,
    averageScore: 0,
    totalExercises: 0,
  });

  // 1. Reusable function to fetch daily video data with Alert + Retry mechanism
  const loadVideo = useCallback(async () => {
    setIsVideoLoading(true);
    try {
      const videoData = await fetchDailyVideoData(TOTAL_VIDEOS);
      setVideo(videoData);
    } catch (error) {
      console.error("Error obtaining daily video:", error);
      Alert.alert("Error de carga", "No se pudo cargar el video del día.", [
        { text: "Cancelar", style: "cancel" },
        { text: "Reintentar", onPress: () => loadVideo() },
      ]);
    } finally {
      setIsVideoLoading(false);
    }
  }, []);

  // 2. Reusable function to fetch progress stats with Alert + Retry mechanism
  const loadStats = useCallback(async () => {
    if (!user?.uid) return;

    setIsStatsLoading(true);
    try {
      const userStats = await fetchUserProgressStats(user.uid);
      setStats(userStats);
    } catch (error) {
      console.error("Error loading progress report:", error);
      Alert.alert(
        "Error de progreso",
        "No se pudieron obtener tus estadísticas actualizadas.",
        [
          { text: "Cancelar", style: "cancel" },
          { text: "Reintentar", onPress: () => loadStats() },
        ],
      );
    } finally {
      setIsStatsLoading(false);
    }
  }, [user?.uid]);

  // Initial video fetch when user session is available
  useEffect(() => {
    if (user?.uid) {
      loadVideo();
    }
  }, [user?.uid, loadVideo]);

  // Refresh user stats whenever the screen comes into focus
  useFocusEffect(
    useCallback(() => {
      loadStats();
    }, [loadStats]),
  );

  // 3. Resilient handler to open external URLs
  const handleWatchVideo = async () => {
    if (!video?.videoUrl) {
      Alert.alert("Video no disponible", "No se encontró el enlace del video.");
      return;
    }

    try {
      // Attempting to open directly; Linking will throw an exception if opening fails
      await Linking.openURL(video.videoUrl);
    } catch (error) {
      console.error("Error attempting to open video:", error);
      Alert.alert(
        "No se pudo abrir",
        "Asegúrate de tener instalado un navegador o una aplicación compatible.",
      );
    }
  };

  const progressPercentage =
    stats.totalExercises > 0
      ? (stats.completedCount / stats.totalExercises) * 100
      : 0;

  return {
    // The UI stays in loading state if either of the two requests is still pending
    isLoading: isVideoLoading || isStatsLoading,
    stats,
    video,
    progressPercentage,
    handleWatchVideo,
    refetchVideo: loadVideo,
    refetchStats: loadStats,
  };
};
