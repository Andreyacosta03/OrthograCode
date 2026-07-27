import { useFocusEffect } from "expo-router";
import { useCallback } from "react";
import { BackHandler } from "react-native";

// Custom hook to handle hardware back button press on Android devices
export const useExitApp = () => {
  return useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        BackHandler.exitApp();
        return true;
      };
      const subscribe = BackHandler.addEventListener(
        "hardwareBackPress",
        onBackPress,
      );
      return () => subscribe.remove();
    }, []),
  );
};
