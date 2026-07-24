import { StyleSheet, View } from "react-native";

interface CircleProps {
  windowWidth: number;
}

export const Circle = ({ windowWidth }: CircleProps) => {
  return <View style={styles(windowWidth).circle} />;
};

const styles = (windowWidth: number) =>
  StyleSheet.create({
    circle: {
      position: "absolute",
      width: windowWidth * 1.5,
      height: windowWidth * 1.5,
      borderRadius: windowWidth,
      backgroundColor: "#F0F4FF",
      top: -windowWidth * 1.1,
      left: -windowWidth * 0.25,
    },
  });
