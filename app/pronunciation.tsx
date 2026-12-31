import { router } from "expo-router";
import * as Speech from "expo-speech";
import React, { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const exercises = [
  {
    title: "Daily Introduction",
    level: "Beginner",
    sentence: "Hello, my name is Abhi. Nice to meet you.",
  },
  {
    title: "Daily Routine",
    level: "Beginner",
    sentence: "I wake up early and go to college every day.",
  },
  {
    title: "Express Yourself",
    level: "Intermediate",
    sentence: "I would like to improve my English speaking skills.",
  },
  {
    title: "Conversation Practice",
    level: "Intermediate",
    sentence: "Could you please explain that to me again?",
  },
];

export default function PronunciationScreen() {
  const [selected, setSelected] = useState<number | null>(null);
  const [speaking, setSpeaking] = useState(false);

  const playExample = () => {
    if (selected === null) return;

    setSpeaking(true);

    Speech.speak(exercises[selected].sentence, {
      language: "en-US",
      rate: 0.8,
      onDone: () => setSpeaking(false),
      onStopped: () => setSpeaking(false),
      onError: () => {
        setSpeaking(false);
        Alert.alert("Audio error", "Unable to play the example.");
      },
    });
  };

  const stopExample = () => {
    Speech.stop();
    setSpeaking(false);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
        <Text style={styles.back}>← Back to Explore</Text>
      </TouchableOpacity>

      <Text style={styles.label}>SPEAK WITH CONFIDENCE</Text>
      <Text style={styles.heading}>Pronunciation Lab</Text>
      <Text style={styles.subtitle}>
        Listen, practise and improve your spoken English.
      </Text>

      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>Your voice matters!</Text>
        <Text style={styles.bannerText}>
          Consistent speaking practice helps build confidence.
        </Text>
        <Text style={styles.bannerIcon}>🎙️</Text>
      </View>

      <Text style={styles.sectionTitle}>Choose your exercise</Text>

      {exercises.map((item, index) => (
        <TouchableOpacity
          key={item.title}
          style={[
            styles.exercise,
            selected === index && styles.selectedExercise,
          ]}
          onPress={() => {
            stopExample();
            setSelected(index);
          }}
        >
          <View style={styles.exerciseIcon}>
            <Text style={styles.mic}>🎤</Text>
          </View>

          <View style={styles.exerciseInfo}>
            <Text style={styles.exerciseTitle}>{item.title}</Text>
            <Text style={styles.exerciseLevel}>{item.level}</Text>
          </View>

          <Text style={styles.arrow}>{selected === index ? "✓" : "›"}</Text>
        </TouchableOpacity>
      ))}

      {selected !== null && (
        <View style={styles.practice}>
          <Text style={styles.practiceLabel}>YOUR PRACTICE SENTENCE</Text>

          <Text style={styles.sentence}>"{exercises[selected].sentence}"</Text>

          <TouchableOpacity
            style={styles.audioButton}
            onPress={speaking ? stopExample : playExample}
          >
            <Text style={styles.audioButtonText}>
              {speaking ? "■ Stop audio" : "▶ Listen to example"}
            </Text>
          </TouchableOpacity>

          <View style={styles.micContainer}>
            <Text style={styles.micTitle}>Your speaking practice</Text>
            <Text style={styles.micDescription}>
              Listen to the example and practise saying the sentence aloud.
            </Text>

            <View style={styles.micCircle}>
              <Text style={styles.micLarge}>🎙️</Text>
            </View>

            <Text style={styles.micHint}>
              Microphone assessment will be connected in the next step.
            </Text>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212" },
  content: { padding: 22, paddingTop: 30, paddingBottom: 50 },
  backButton: { marginBottom: 25 },
  back: { color: "#A78BFA", fontSize: 14 },
  label: {
    color: "#F0A35E",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 2,
  },
  heading: { color: "#FFFFFF", fontSize: 29, fontWeight: "800", marginTop: 10 },
  subtitle: { color: "#A1A1AA", fontSize: 14, lineHeight: 22, marginTop: 10 },
  banner: {
    backgroundColor: "#6B3E22",
    borderRadius: 18,
    padding: 20,
    marginTop: 25,
  },
  bannerTitle: { color: "#FFFFFF", fontSize: 19, fontWeight: "800" },
  bannerText: { color: "#F2D7C3", fontSize: 13, marginTop: 8, lineHeight: 20 },
  bannerIcon: { fontSize: 32, marginTop: 12 },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "700",
    marginTop: 30,
    marginBottom: 15,
  },
  exercise: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#202024",
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#303036",
  },
  selectedExercise: { borderColor: "#E67E22", backgroundColor: "#30251E" },
  exerciseIcon: {
    width: 45,
    height: 45,
    backgroundColor: "#38291F",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  mic: { fontSize: 21 },
  exerciseInfo: { flex: 1, marginLeft: 13 },
  exerciseTitle: { color: "#FFFFFF", fontWeight: "700", fontSize: 14 },
  exerciseLevel: { color: "#E6A46F", fontSize: 11, marginTop: 6 },
  arrow: { color: "#E6A46F", fontSize: 24 },
  practice: {
    backgroundColor: "#202024",
    borderRadius: 18,
    padding: 18,
    marginTop: 20,
  },
  practiceLabel: {
    color: "#E6A46F",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1,
  },
  sentence: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
    lineHeight: 30,
    marginTop: 18,
  },
  audioButton: {
    backgroundColor: "#6B3E22",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 22,
  },
  audioButtonText: { color: "#FFFFFF", fontWeight: "700" },
  micContainer: { alignItems: "center", marginTop: 30 },
  micTitle: { color: "#FFFFFF", fontSize: 17, fontWeight: "700" },
  micDescription: {
    color: "#A1A1AA",
    fontSize: 12,
    textAlign: "center",
    lineHeight: 19,
    marginTop: 8,
  },
  micCircle: {
    width: 85,
    height: 85,
    borderRadius: 45,
    backgroundColor: "#38291F",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
  },
  micLarge: { fontSize: 36 },
  micHint: {
    color: "#A1A1AA",
    fontSize: 11,
    textAlign: "center",
    marginTop: 14,
  },
});
