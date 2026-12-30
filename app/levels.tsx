import AsyncStorage from "@react-native-async-storage/async-storage";

import React, { useEffect, useState } from "react";

import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { router, useLocalSearchParams } from "expo-router";

export default function LevelsScreen() {
  const params = useLocalSearchParams();

  const language = Array.isArray(params.language)
    ? params.language[0]
    : params.language;

  const difficulty = Array.isArray(params.difficulty)
    ? params.difficulty[0]
    : params.difficulty;

  const [unlockedLevel, setUnlockedLevel] = useState(1);
  useEffect(() => {
    const loadUnlockedLevel = async () => {
      const savedLevel = await AsyncStorage.getItem("unlockedLevel");

      if (savedLevel) {
        setUnlockedLevel(Number(savedLevel));
      }
    };

    loadUnlockedLevel();
  }, []);

  const openLevel = (level: number) => {
    if (level <= unlockedLevel) {
      router.push(
        `/lesson?language=${language}&difficulty=${difficulty}&level=${level}`,
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose Lesson 📚 </Text>
      ```
      {[1, 2, 3].map((level) => (
        <TouchableOpacity
          key={level}
          style={[
            styles.levelButton,

            level > unlockedLevel && styles.lockedButton,
          ]}
          onPress={() => openLevel(level)}
        >
          <Text style={styles.buttonText}>
            {level <= unlockedLevel ? `Lesson ${level}` : `Lesson ${level} 🔒`}
          </Text>
        </TouchableOpacity>
      ))}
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
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 40,
    color: "#2E86DE",
  },

  levelButton: {
    backgroundColor: "#2E86DE",
    width: "90%",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    alignItems: "center",
  },

  lockedButton: {
    backgroundColor: "#95A5A6",
  },

  buttonText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },
});
