import React from "react";

import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { router } from "expo-router";

import { LinearGradient } from "expo-linear-gradient";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient
        colors={["#E8F8F5", "#D6EAF8", "#EBDEF0"]}
        style={styles.gradient}
      >
        <Text style={styles.title}>👋 Welcome Back </Text>
        ```
        <Text style={styles.subtitle}>
          Continue improving your English today 🚀
        </Text>
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>⭐ 120</Text>

            <Text style={styles.statLabel}>XP</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statValue}>🔥 5</Text>

            <Text style={styles.statLabel}>Streak</Text>
          </View>
        </View>
        <View style={styles.levelCard}>
          <Text style={styles.levelText}>🏆 Level 2</Text>
        </View>
        <TouchableOpacity
          style={styles.mainButton}
          onPress={() => router.push("/language")}
        >
          <Text style={styles.buttonText}>🚀 Start Learning</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.chatButton}
          onPress={() => router.push("/chat")}
        >
          <Text style={styles.buttonText}>🤖 AI English Chat</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.practiceButton}
          onPress={() => router.push("/practice")}
        >
          <Text style={styles.buttonText}>🎯 Daily Practice</Text>
        </TouchableOpacity>
      </LinearGradient>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  gradient: {
    flex: 1,
    padding: 25,
    minHeight: "100%",
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#2E86DE",
    marginTop: 60,
  },

  subtitle: {
    fontSize: 18,
    color: "#555",
    marginTop: 10,
    lineHeight: 28,
    marginBottom: 35,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  statCard: {
    backgroundColor: "#fff",
    width: "48%",
    padding: 25,
    borderRadius: 25,
    alignItems: "center",

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 5,
  },

  statValue: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2E86DE",
  },

  statLabel: {
    marginTop: 8,
    fontSize: 16,
    color: "#777",
  },

  levelCard: {
    backgroundColor: "#9B59B6",
    marginTop: 25,
    padding: 22,
    borderRadius: 25,
    alignItems: "center",
  },

  levelText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },

  mainButton: {
    backgroundColor: "#2ECC71",
    marginTop: 40,
    paddingVertical: 20,
    borderRadius: 20,
    alignItems: "center",
  },

  chatButton: {
    backgroundColor: "#3498DB",
    marginTop: 20,
    paddingVertical: 20,
    borderRadius: 20,
    alignItems: "center",
  },

  practiceButton: {
    backgroundColor: "#E67E22",
    marginTop: 20,
    paddingVertical: 20,
    borderRadius: 20,
    alignItems: "center",
    marginBottom: 40,
  },

  buttonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
});
