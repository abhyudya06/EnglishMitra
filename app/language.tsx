import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function LanguageScreen() {
  const chooseLanguage = (language: string) => {
    router.push(`/difficulty?language=${language}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose Your Language 🌍 </Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => chooseLanguage("marathi")}
      >
        <Text style={styles.buttonText}>Marathi</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.button}
        onPress={() => chooseLanguage("hindi")}
      >
        <Text style={styles.buttonText}>Hindi</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 40,
    color: "#2E86DE",
    textAlign: "center",
  },

  button: {
    backgroundColor: "#2E86DE",
    width: "90%",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },
});
