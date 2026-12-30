import React from "react";

import { ScrollView, StyleSheet, Text, View } from "react-native";

import { LinearGradient } from "expo-linear-gradient";

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient
        colors={["#E8F8F5", "#D6EAF8", "#EBDEF0"]}
        style={styles.gradient}
      >
        <View style={styles.profileCard}>
          <Text style={styles.avatar}>👤 </Text>
          ```
          <Text style={styles.name}>English Learner</Text>
          <Text style={styles.quote}>"Practice every day to improve 🚀"</Text>
        </View>
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>⭐ 120</Text>

            <Text style={styles.statLabel}>XP</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statValue}>🔥 5</Text>

            <Text style={styles.statLabel}>Streak</Text>
          </View>
        </View>
        <View style={styles.bigCard}>
          <Text style={styles.bigCardText}>🏆 Current Level: 2</Text>
        </View>
        <View style={styles.bigCard}>
          <Text style={styles.bigCardText}>📚 Lessons Completed: 8</Text>
        </View>
        <View style={styles.bigCard}>
          <Text style={styles.bigCardText}>🎯 Accuracy: 87%</Text>
        </View>
        <Text style={styles.sectionTitle}>🏆 Achievements</Text>

        <View style={styles.achievementCard}>
          <Text style={styles.achievementText}>🔥 5 Day Streak</Text>
        </View>

        <View style={styles.achievementCard}>
          <Text style={styles.achievementText}>⭐ Earned 120 XP</Text>
        </View>

        <View style={styles.achievementCard}>
          <Text style={styles.achievementText}>📚 Completed 8 Lessons</Text>
        </View>

        <View style={styles.achievementCard}>
          <Text style={styles.achievementText}>🎯 Finished Daily Practice</Text>
        </View>
      </LinearGradient>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2E86DE",
    marginTop: 35,
    marginBottom: 20,
  },

  achievementCard: {
    backgroundColor: "#fff",
    padding: 22,
    borderRadius: 22,
    marginBottom: 18,

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 5,
  },

  achievementText: {
    fontSize: 20,
    fontWeight: "600",
    color: "#444",
  },

  gradient: {
    padding: 25,
    minHeight: "100%",
  },

  profileCard: {
    backgroundColor: "#fff",
    padding: 35,
    borderRadius: 30,
    alignItems: "center",

    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 8,

    marginTop: 50,
  },

  avatar: {
    fontSize: 70,
  },

  name: {
    fontSize: 30,
    fontWeight: "bold",
    marginTop: 15,
    color: "#2E86DE",
  },

  quote: {
    fontSize: 16,
    color: "#666",
    marginTop: 10,
    textAlign: "center",
    lineHeight: 26,
  },

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 30,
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

  bigCard: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 25,
    marginTop: 25,

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 5,
  },

  bigCardText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
  },
});
