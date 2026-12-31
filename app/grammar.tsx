import { router } from "expo-router";
import React, { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const lessons = [
  {
    title: "Parts of Speech",
    level: "Beginner",
    description: "Understand nouns, verbs, adjectives and more.",
    question: "Which word is a noun?",
    options: ["Beautiful", "Quickly", "Teacher", "Running"],
    answer: "Teacher",
    explanation:
      "A noun names a person, place, thing or idea. Teacher is a person.",
  },
  {
    title: "Articles",
    level: "Beginner",
    description: "Learn when to use a, an and the.",
    question: "Choose the correct sentence.",
    options: [
      "She is a honest girl.",
      "She is an honest girl.",
      "She is the honest girl.",
      "She is honest an girl.",
    ],
    answer: "She is an honest girl.",
    explanation:
      "Use 'an' before a vowel sound. Honest begins with a silent h.",
  },
  {
    title: "Present Simple Tense",
    level: "Beginner",
    description: "Talk about habits and daily routines.",
    question: "She _____ to college every day.",
    options: ["go", "going", "goes", "gone"],
    answer: "goes",
    explanation: "With he, she or it, we generally add -s or -es to the verb.",
  },
  {
    title: "Prepositions",
    level: "Beginner",
    description: "Understand in, on, at and other prepositions.",
    question: "The book is _____ the table.",
    options: ["at", "on", "into", "from"],
    answer: "on",
    explanation: "We use 'on' when something is positioned on a surface.",
  },
];

export default function GrammarScreen() {
  const [selected, setSelected] = useState<number | null>(null);
  const [answer, setAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState<number[]>([]);

  const lesson = selected !== null ? lessons[selected] : null;

  const chooseAnswer = (option: string) => {
    if (answer !== null || selected === null) return;

    setAnswer(option);

    if (option === lessons[selected].answer) {
      setScore((prev) => prev + 1);
      setCompleted((prev) =>
        prev.includes(selected) ? prev : [...prev, selected],
      );
    }
  };

  const nextLesson = () => {
    setSelected(null);
    setAnswer(null);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.back}>← Back to Explore</Text>
      </TouchableOpacity>

      <Text style={styles.label}>ENGLISH MITRA ACADEMY</Text>
      <Text style={styles.heading}>Grammar Academy</Text>
      <Text style={styles.subtitle}>
        Build strong grammar foundations, one lesson at a time.
      </Text>

      <View style={styles.progress}>
        <Text style={styles.progressTitle}>Your learning progress</Text>
        <Text style={styles.progressNumber}>
          {completed.length}/{lessons.length} lessons passed
        </Text>
        <View style={styles.track}>
          <View
            style={[
              styles.fill,
              { width: `${(completed.length / lessons.length) * 100}%` },
            ]}
          />
        </View>
        <Text style={styles.score}>Quiz points: {score}</Text>
      </View>

      {lesson ? (
        <View style={styles.quiz}>
          <TouchableOpacity onPress={nextLesson}>
            <Text style={styles.back}>← All lessons</Text>
          </TouchableOpacity>

          <Text style={styles.level}>{lesson.level}</Text>
          <Text style={styles.lessonTitle}>{lesson.title}</Text>
          <Text style={styles.question}>{lesson.question}</Text>

          {lesson.options.map((option) => {
            const correct = option === lesson.answer;
            const chosen = answer === option;

            return (
              <TouchableOpacity
                key={option}
                disabled={answer !== null}
                onPress={() => chooseAnswer(option)}
                style={[
                  styles.option,
                  chosen && correct && styles.correct,
                  chosen && !correct && styles.wrong,
                  answer !== null && correct && styles.correct,
                ]}
              >
                <Text style={styles.optionText}>{option}</Text>
                {answer !== null && correct && (
                  <Text style={styles.answerMark}>✓</Text>
                )}
              </TouchableOpacity>
            );
          })}

          {answer !== null && (
            <View style={styles.explanation}>
              <Text style={styles.feedback}>
                {answer === lesson.answer ? "Correct! 🎉" : "Not quite!"}
              </Text>
              <Text style={styles.explanationText}>{lesson.explanation}</Text>
              <TouchableOpacity style={styles.button} onPress={nextLesson}>
                <Text style={styles.buttonText}>Back to lessons</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      ) : (
        <>
          <Text style={styles.sectionTitle}>Available lessons</Text>

          {lessons.map((item, index) => (
            <TouchableOpacity
              key={item.title}
              style={styles.lessonCard}
              onPress={() => {
                setSelected(index);
                setAnswer(null);
              }}
            >
              <View style={styles.lessonIcon}>
                <Text style={styles.iconText}>Aa</Text>
              </View>
              <View style={styles.lessonInfo}>
                <Text style={styles.lessonName}>{item.title}</Text>
                <Text style={styles.lessonDescription}>{item.description}</Text>
                <Text style={styles.lessonLevel}>{item.level}</Text>
              </View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          ))}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212" },
  content: { padding: 22, paddingTop: 30, paddingBottom: 50 },
  back: { color: "#A78BFA", fontSize: 14, marginBottom: 25 },
  label: {
    color: "#A78BFA",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 2,
  },
  heading: { color: "#FFFFFF", fontSize: 29, fontWeight: "800", marginTop: 10 },
  subtitle: { color: "#A1A1AA", fontSize: 14, lineHeight: 22, marginTop: 10 },
  progress: {
    backgroundColor: "#202024",
    padding: 18,
    borderRadius: 17,
    marginTop: 25,
  },
  progressTitle: { color: "#FFFFFF", fontWeight: "700", fontSize: 16 },
  progressNumber: { color: "#A78BFA", marginTop: 12, fontSize: 13 },
  track: {
    height: 7,
    backgroundColor: "#38383F",
    borderRadius: 10,
    marginTop: 10,
  },
  fill: { height: 7, backgroundColor: "#8B7BFF", borderRadius: 10 },
  score: { color: "#A1A1AA", fontSize: 12, marginTop: 10 },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
    marginTop: 30,
    marginBottom: 15,
  },
  lessonCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#202024",
    borderRadius: 15,
    padding: 15,
    marginBottom: 13,
  },
  lessonIcon: {
    width: 48,
    height: 48,
    borderRadius: 13,
    backgroundColor: "#332B5D",
    alignItems: "center",
    justifyContent: "center",
  },
  iconText: { color: "#A78BFA", fontWeight: "800", fontSize: 18 },
  lessonInfo: { flex: 1, marginLeft: 13 },
  lessonName: { color: "#FFFFFF", fontSize: 15, fontWeight: "700" },
  lessonDescription: { color: "#A1A1AA", fontSize: 11, marginTop: 5 },
  lessonLevel: { color: "#A78BFA", fontSize: 11, marginTop: 6 },
  arrow: { color: "#A78BFA", fontSize: 28 },
  quiz: { backgroundColor: "#202024", padding: 18, borderRadius: 17 },
  level: { color: "#A78BFA", fontSize: 12, fontWeight: "700" },
  lessonTitle: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "800",
    marginTop: 8,
  },
  question: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "600",
    marginTop: 28,
    marginBottom: 18,
  },
  option: {
    backgroundColor: "#303036",
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  optionText: { color: "#FFFFFF", fontSize: 14, flex: 1 },
  correct: {
    backgroundColor: "#174C36",
    borderWidth: 1,
    borderColor: "#22C55E",
  },
  wrong: { backgroundColor: "#542929", borderWidth: 1, borderColor: "#EF4444" },
  answerMark: { color: "#FFFFFF", fontWeight: "800" },
  explanation: {
    marginTop: 18,
    backgroundColor: "#292638",
    padding: 15,
    borderRadius: 12,
  },
  feedback: { color: "#C4B5FD", fontSize: 17, fontWeight: "800" },
  explanationText: { color: "#E4E4E7", marginTop: 8, lineHeight: 21 },
  button: {
    backgroundColor: "#6C63FF",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 18,
  },
  buttonText: { color: "#FFFFFF", fontWeight: "700" },
});
