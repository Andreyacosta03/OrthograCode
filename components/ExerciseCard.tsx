import {
  getScoreBadgeStyles,
  moduleColors,
  moduleIcons,
} from "@/utils/homeHelpers";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Href, useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface ExerciseCardProps {
  exercise: {
    id: string;
    topic?: string;
    difficulty?: string;
    questions?: number;
  };
  index: number;
  userScore: number;
}

export const ExerciseCard = ({
  exercise,
  index,
  userScore,
}: ExerciseCardProps) => {
  const router = useRouter();

  const isCompleted = userScore !== undefined;
  const isPerfect = userScore === 100;

  const accentColor = moduleColors[index % moduleColors.length];
  const iconName = moduleIcons[index % moduleIcons.length];
  const badgeStyle = isCompleted ? getScoreBadgeStyles(userScore!) : null;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={styles.exerciseCard}
      onPress={() => router.push(`exercise/${exercise.id}` as Href)}
      disabled={isPerfect}
    >
      <View style={[styles.cardAccentBar, { backgroundColor: accentColor }]} />

      {/* Main Content Area */}
      <View style={styles.cardMainContent}>
        {/* Exercise Icon */}
        <View
          style={[styles.iconWrapper, { backgroundColor: `${accentColor}12` }]}
        >
          <MaterialCommunityIcons
            name={iconName as any}
            size={24}
            color={accentColor}
          />
          {isPerfect && (
            <View style={styles.successCheckDot}>
              <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
            </View>
          )}
        </View>

        {/* Card Body */}
        <View style={styles.cardInfoBody}>
          <Text style={styles.cardTopicTitle} numberOfLines={1}>
            {exercise.topic}
          </Text>
          <View style={styles.metadataRow}>
            <Text
              style={[styles.metaLabel, isPerfect && styles.metaLabelCompleted]}
            >
              {isPerfect ? "Completado" : exercise.difficulty}
            </Text>
            <View style={styles.bulletSeparator} />
            <Text style={styles.metaLabel}>
              {exercise.questions || 0} preguntas
            </Text>
          </View>
        </View>
      </View>

      {/* Progress bar */}

      {!isPerfect && (
        <View
          style={{
            height: 3,
            width: `${Math.min(Math.max(userScore || 0, 0), 100)}%`,
            backgroundColor: badgeStyle?.bg || accentColor,
          }}
        />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  exerciseCard: {
    flexDirection: "column",
    backgroundColor: "#edf2f8d1",
    borderRadius: 16,
    padding: 0,
    position: "relative",
    overflow: "hidden",
  },
  cardMainContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
  },
  cardAccentBar: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
  },
  iconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    marginLeft: 4,
  },
  successCheckDot: {
    position: "absolute",
    bottom: -2,
    right: -2,
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
  },
  cardInfoBody: {
    flex: 1,
    marginLeft: 14,
  },
  cardTopicTitle: {
    fontSize: 16,
    color: "#1A1C1E",
    marginBottom: 4,
    fontWeight: "600",
  },
  metadataRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  metaLabel: {
    fontSize: 12,
    color: "#6B7280",
  },
  metaLabelCompleted: {
    color: "#4CAF50",
    fontWeight: "700",
  },
  bulletSeparator: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#9CA3AF",
    marginHorizontal: 8,
  },
  rightActionSlot: {
    marginLeft: 8,
    justifyContent: "center",
  },
  scoreChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  scoreChipText: {
    fontSize: 12,
    fontWeight: "700",
  },
});
