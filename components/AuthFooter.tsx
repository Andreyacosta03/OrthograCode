import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface AuthFooterProps {
  title: string;
  linkText: string;
  onPress: () => void;
}

// Custom footer component for authentication screens with a title and a link
export const AuthFooter = ({ title, linkText, onPress }: AuthFooterProps) => {
  return (
    <View style={styles.footer}>
      <Text style={styles.footerText}>{title}</Text>
      <TouchableOpacity onPress={onPress}>
        <Text style={styles.linkText}>{linkText}</Text>
      </TouchableOpacity>
    </View>
  );
};
const styles = StyleSheet.create({
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 40,
  },
  footerText: {
    fontFamily: "Body-Medium",
    color: "#6C7278",
    fontSize: 15,
  },
  linkText: {
    fontFamily: "Body-Medium",
    color: "#4A61DD",
    fontSize: 15,
    fontWeight: "700",
  },
});
