import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { router, useLocalSearchParams } from "expo-router";

export default function DifficultyScreen() {
  const params = useLocalSearchParams();

  const language = Array.isArray(params.language)
    ? params.language[0]
    : params.language;

  const chooseDifficulty = (difficulty: string) => {
    router.push(`/levels?language=${language}&difficulty=${difficulty}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose Difficulty 🎯 </Text>
      <TouchableOpacity
        style={styles.easyButton}
        onPress={() => chooseDifficulty("easy")}
      >
        <Text style={styles.buttonText}>Easy</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.mediumButton}
        onPress={() => chooseDifficulty("medium")}
      >
        <Text style={styles.buttonText}>medium</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.hardButton}
        onPress={() => chooseDifficulty("hard")}
      >
        <Text style={styles.buttonText}>Hard</Text>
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
  },

  easyButton: {
    backgroundColor: "#27AE60",
    width: "90%",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    alignItems: "center",
  },

  mediumButton: {
    backgroundColor: "#F39C12",
    width: "90%",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    alignItems: "center",
  },

  hardButton: {
    backgroundColor: "#E74C3C",
    width: "90%",
    padding: 20,
    borderRadius: 15,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },
});
