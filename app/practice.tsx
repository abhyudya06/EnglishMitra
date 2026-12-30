import React, { useState } from "react";

import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

const hindiQuestions = [
  {
    native: "अगर मेरे पास समय होता तो मैं अंग्रेज़ी सीखता",
    english: "If I had time, I would learn English",
  },

  {
    native: "क्या आप इसे फिर से समझा सकते हैं?",
    english: "Could you explain this again?",
  },

  {
    native: "मैं दो साल से अंग्रेज़ी सीख रहा हूँ",
    english: "I have been learning English for two years",
  },

  {
    native: "मुझे सार्वजनिक रूप से बोलने में डर लगता है",
    english: "I feel nervous speaking in public",
  },

  {
    native: "मैं हर दिन अभ्यास करने की कोशिश करता हूँ",
    english: "I try to practice every day",
  },

  {
    native: "मुझे अपनी अंग्रेज़ी सुधारनी है",
    english: "I want to improve my English",
  },

  {
    native: "क्या आप धीरे बोल सकते हैं?",
    english: "Could you speak slowly?",
  },

  {
    native: "मैं आत्मविश्वास से बोलना चाहता हूँ",
    english: "I want to speak confidently",
  },

  {
    native: "मैंने यह पहले कभी नहीं किया",
    english: "I have never done this before",
  },

  {
    native: "मैं अपनी गलतियों से सीख रहा हूँ",
    english: "I am learning from my mistakes",
  },

  {
    native: "मुझे नई चीजें सीखना पसंद है",
    english: "I enjoy learning new things",
  },

  {
    native: "मैं अंग्रेज़ी में बेहतर बनना चाहता हूँ",
    english: "I want to become better at English",
  },

  {
    native: "क्या आप मेरी मदद कर सकते हैं?",
    english: "Can you help me?",
  },

  {
    native: "मैं रोज़ अभ्यास करता हूँ",
    english: "I practice every day",
  },

  {
    native: "मैं अब पहले से ज्यादा आत्मविश्वासी हूँ",
    english: "I am more confident now than before",
  },

  {
    native: "मैं आसानी से हार नहीं मानता",
    english: "I do not give up easily",
  },

  {
    native: "मैं अपने लक्ष्य तक पहुँचूँगा",
    english: "I will achieve my goal",
  },

  {
    native: "मैं अंग्रेज़ी में बातचीत करना चाहता हूँ",
    english: "I want to communicate in English",
  },

  {
    native: "मैं धीरे-धीरे बेहतर हो रहा हूँ",
    english: "I am improving gradually",
  },

  {
    native: "सफलता अभ्यास से आती है",
    english: "Success comes from practice",
  },
];
const marathiQuestions = [
  {
    native: "जर माझ्याकडे वेळ असता तर मी इंग्रजी शिकलो असतो",
    english: "If I had time, I would learn English",
  },

  {
    native: "तुम्ही हे पुन्हा समजावू शकता का?",
    english: "Could you explain this again?",
  },

  {
    native: "मी दोन वर्षांपासून इंग्रजी शिकत आहे",
    english: "I have been learning English for two years",
  },

  {
    native: "मला लोकांसमोर बोलताना भीती वाटते",
    english: "I feel nervous speaking in public",
  },

  {
    native: "मी दररोज सराव करण्याचा प्रयत्न करतो",
    english: "I try to practice every day",
  },

  {
    native: "मला माझं इंग्रजी सुधारायचं आहे",
    english: "I want to improve my English",
  },

  {
    native: "तुम्ही हळू बोलू शकता का?",
    english: "Could you speak slowly?",
  },

  {
    native: "मला आत्मविश्वासाने बोलायचं आहे",
    english: "I want to speak confidently",
  },

  {
    native: "मी हे याआधी कधीच केले नाही",
    english: "I have never done this before",
  },

  {
    native: "मी माझ्या चुका सुधारत आहे",
    english: "I am learning from my mistakes",
  },

  {
    native: "मला नवीन गोष्टी शिकायला आवडतात",
    english: "I enjoy learning new things",
  },

  {
    native: "मला इंग्रजीत चांगलं व्हायचं आहे",
    english: "I want to become better at English",
  },

  {
    native: "तुम्ही मला मदत करू शकता का?",
    english: "Can you help me?",
  },

  {
    native: "मी दररोज सराव करतो",
    english: "I practice every day",
  },

  {
    native: "मी आता आधीपेक्षा जास्त आत्मविश्वासू आहे",
    english: "I am more confident now than before",
  },

  {
    native: "मी सहज हार मानत नाही",
    english: "I do not give up easily",
  },

  {
    native: "मी माझं ध्येय पूर्ण करेन",
    english: "I will achieve my goal",
  },

  {
    native: "मला इंग्रजीमध्ये संवाद साधायचा आहे",
    english: "I want to communicate in English",
  },

  {
    native: "मी हळूहळू सुधारत आहे",
    english: "I am improving gradually",
  },

  {
    native: "यश सरावातून येतं",
    english: "Success comes from practice",
  },
];

export default function PracticeScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const [score, setScore] = useState(0);

  const [finished, setFinished] = useState(false);
  const [language, setLanguage] = useState("hindi");

  const practiceSentences =
    language === "hindi" ? hindiQuestions : marathiQuestions;

  const currentSentence = practiceSentences[currentIndex];

  const handleCorrect = () => {
    setScore((prev) => prev + 1);

    if (currentIndex + 1 >= practiceSentences.length) {
      setFinished(true);
      return;
    }

    setCurrentIndex((prev) => prev + 1);
  };

  if (finished) {
    return (
      <LinearGradient
        colors={["#E8F8F5", "#D6EAF8", "#EBDEF0"]}
        style={styles.container}
      >
        <View style={styles.card}>
          <Text style={styles.title}>🎉 Daily Practice Complete</Text>

          <Text style={styles.score}>Score: {score}/20</Text>

          <Text style={styles.message}>Keep practicing daily 😄🔥</Text>
        </View>
      </LinearGradient>
    );
  }

  return (
    <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
      <LinearGradient
        colors={["#E8F8F5", "#D6EAF8", "#EBDEF0"]}
        style={styles.container}
      >
        <View style={styles.card}>
          <View style={styles.languageRow}>
            <TouchableOpacity
              style={styles.languageButton}
              onPress={() => setLanguage("hindi")}
            >
              ```
              <Text style={styles.buttonText}> Hindi</Text>
              ```
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.languageButton}
              onPress={() => setLanguage("marathi")}
            >
              ```
              <Text style={styles.buttonText}> Marathi</Text>
              ```
            </TouchableOpacity>
          </View>

          <Text style={styles.progress}>Question {currentIndex + 1}/20</Text>

          <Text style={styles.native}>{currentSentence.native}</Text>

          <Text style={styles.english}>{currentSentence.english}</Text>

          <TouchableOpacity
            style={styles.correctButton}
            onPress={handleCorrect}
          >
            <Text style={styles.buttonText}>I Practiced It ✅</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: "100%",
    padding: 20,
    justifyContent: "center",
  },
  languageRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
  },

  languageButton: {
    backgroundColor: "#9B59B6",
    width: "48%",
    paddingVertical: 15,
    borderRadius: 18,
    alignItems: "center",
  },

  card: {
    backgroundColor: "#fff",
    padding: 30,
    borderRadius: 30,

    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 12,

    elevation: 8,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#2E86DE",
    textAlign: "center",
  },

  score: {
    fontSize: 24,
    textAlign: "center",
    marginTop: 20,
    color: "#333",
  },

  message: {
    fontSize: 18,
    textAlign: "center",
    marginTop: 20,
    color: "#666",
  },

  progress: {
    fontSize: 18,
    color: "#666",
    marginBottom: 20,
  },

  native: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#2E86DE",
    textAlign: "center",
    marginBottom: 25,
  },

  english: {
    fontSize: 24,
    textAlign: "center",
    color: "#444",
    marginBottom: 40,
  },

  correctButton: {
    backgroundColor: "#2ECC71",
    paddingVertical: 18,
    borderRadius: 20,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
