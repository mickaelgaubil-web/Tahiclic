import { StyleSheet, Text, View } from "react-native";

import { colors } from "../../constants/colors";

export default function CreateScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Publier une annonce</Text>
      <Text style={styles.subtitle}>Commencez à vendre vos articles.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.text,
  },
  subtitle: {
    marginTop: 8,
    fontSize: 14,
    color: colors.muted,
  },
});
