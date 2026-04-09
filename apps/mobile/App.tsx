import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>DRIFTER</Text>
      <Text style={styles.subtitle}>AZYL — pre-alpha</Text>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#09090b",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#f4f4f5",
    letterSpacing: 4,
  },
  subtitle: {
    fontSize: 14,
    color: "#71717a",
    marginTop: 8,
  },
});
