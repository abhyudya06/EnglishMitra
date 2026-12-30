import ConfettiCannon from "react-native-confetti-cannon";

import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import * as Speech from "expo-speech";
import React, { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { lessonsData } from "./(tabs)/data/lessons";

export default function LessonScreen() {
  const params = useLocalSearchParams();

  const language = Array.isArray(params.language)
    ? params.language[0]
    : params.language;

  const difficulty = Array.isArray(params.difficulty)
    ? params.difficulty[0]
    : params.difficulty;
  const level = Array.isArray(params.level) ? params.level[0] : params.level;

  const lessons =
    lessonsData[difficulty as keyof typeof lessonsData][
      Number(level) as 1 | 2 | 3
    ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [unlockedLessons, setUnlockedLessons] = useState<number[]>([1]);

  const handleCorrect = () => {
    setExplanation("");

    if (currentIndex + 1 >= lessons.length) {
      setFinished(true);

      setScore((prev) => prev + 1);

      setXp((prev) => prev + 10);

      return;
    }

    setScore((prev) => prev + 1);

    setXp((prev) => prev + 10);

    setCurrentIndex((prev) => prev + 1);
  };

  const handleWrong = () => {
    const currentSentence = lessons[currentIndex];

    setExplanation(
      `❌ Incorrect

Correct Sentence:
"${currentSentence.english}"

Practice this sentence slowly and confidently 😄`,
    );
  };

  const [xp, setXp] = useState(0);

  const [playerLevel, setPlayerLevel] = useState(1);
  const [streak, setStreak] = useState(1);
  const [explanation, setExplanation] = useState("");
  const saveProgress = async () => {
    try {
      await AsyncStorage.setItem(
        "unlockedLessons",
        JSON.stringify(unlockedLessons),
      );

      await AsyncStorage.setItem("xp", xp.toString());

      await AsyncStorage.setItem("level", playerLevel.toString());

      await AsyncStorage.setItem("streak", streak.toString());
    } catch (error) {
      console.log(error);
    }
  };
  const loadProgress = async () => {
    try {
      const savedLessons = await AsyncStorage.getItem("unlockedLessons");

      if (savedLessons) {
        setUnlockedLessons(JSON.parse(savedLessons));
      }

      const savedXp = await AsyncStorage.getItem("xp");

      const savedLevel = await AsyncStorage.getItem("level");

      const savedStreak = await AsyncStorage.getItem("streak");

      if (savedXp) setXp(Number(savedXp));

      if (savedLevel) setPlayerLevel(Number(savedLevel));

      if (savedStreak) setStreak(Number(savedStreak));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    saveProgress();
  }, [xp, playerLevel, streak, unlockedLessons]);

  useEffect(() => {
    loadProgress();
  }, []);
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });
  if (finished) {
    const passed = score >= 7;

    return (
      <ScrollView
        contentContainerStyle={{
          paddingBottom: 80,
        }}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={["#E8F8F5", "#D6EAF8", "#EBDEF0"]}
          style={styles.container}
        >
          <ConfettiCannon
            count={120}
            origin={{ x: -10, y: 0 }}
            fadeOut={true}
          />

          <Text style={styles.title}>Lesson Completed 🎉 </Text>

          <Text style={styles.score}>
            Your Score: {score} / {lessons.length}
          </Text>
          <Text style={styles.message}>⭐ You earned {xp} XP</Text>
          <Text style={styles.message}>🔥 Current Streak: {streak} Days</Text>
          {passed ? (
            <>
              <Text style={styles.message}>Next Lesson Unlocked 🔓</Text>
              <TouchableOpacity
                style={styles.correctButton}
                onPress={async () => {
                  setUnlockedLessons((prev) => [...prev, Number(level) + 1]);

                  await AsyncStorage.setItem(
                    "unlockedLevel",
                    String(Number(level) + 1),
                  );

                  router.push(
                    `/lesson?language=${language}&difficulty=${difficulty}&level=${
                      Number(level) + 1
                    }`,
                  );
                }}
              >
                <Text style={styles.buttonText}>Go To Next Lesson →</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <Text style={styles.message}>
                Score 7+ to unlock next lesson 😄
              </Text>

              <TouchableOpacity
                style={styles.wrongButton}
                onPress={() => {
                  setCurrentIndex(0);
                  setScore(0);
                  setFinished(false);
                }}
              >
                <Text style={styles.buttonText}>Retry Lesson</Text>
              </TouchableOpacity>
            </>
          )}
        </LinearGradient>
      </ScrollView>
    );
  }
  const speakSentence = (text: string) => {
    Speech.speak(text, {
      language: "en-US",
      pitch: 1,
      rate: 0.9,
    });
  };
  const progress = ((currentIndex + 1) / lessons.length) * 100;

  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{
        paddingBottom: 100,
      }}
      showsVerticalScrollIndicator={false}
    >
      <LinearGradient
        colors={["#E8F8F5", "#D6EAF8", "#EBDEF0"]}
        style={styles.container}
      >
        <View style={styles.mainCard}>
          <Text style={styles.xpText}>
            <Text style={styles.xpText}>
              ⭐ XP: {xp}
              {"\n"}
              🏆 Level: {playerLevel}
              {"\n"}
              🔥 Streak: {streak} Days
            </Text>
          </Text>

          <View style={styles.progressContainer}>
            <View
              style={[
                styles.progressBar,
                {
                  width: `${progress}%`,
                },
              ]}
            />
          </View>
          <Text style={styles.progressText}>
            {Math.round(progress)}% Complete
          </Text>
          <Text style={styles.lessonCount}>
            Sentence {currentIndex + 1} / {lessons.length}
          </Text>
          <View style={styles.card}>
            <Text style={styles.sentence}>{lessons[currentIndex].native}</Text>
          </View>
          <Text style={styles.instruction}>Speak this sentence loudly </Text>
          <Animated.View style={animatedStyle}>
            <TouchableOpacity
              style={styles.correctButton}
              onPressIn={() => {
                scale.value = withSpring(0.95);
              }}
              onPressOut={() => {
                scale.value = withSpring(1);
              }}
              onPress={handleCorrect}
            >
              ```
              <Text style={styles.buttonText}>I Said It Correctly ✅</Text>
              ```
            </TouchableOpacity>
          </Animated.View>

          <TouchableOpacity style={styles.wrongButton} onPress={handleWrong}>
            <Text style={styles.buttonText}>I Need Practice ❌</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.speakButton}
            onPress={() => speakSentence(lessons[currentIndex].english)}
          >
            <Text style={styles.buttonText}>🔊 Hear Pronunciation</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.profileButton}
            onPress={() => router.push("/profile")}
          >
            <Text style={styles.buttonText}>👤 Profile</Text>
          </TouchableOpacity>

          {explanation ? (
            <View style={styles.explanationBox}>
              <Text style={styles.explanationText}>{explanation} </Text>
            </View>
          ) : null}
        </View>
      </LinearGradient>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    minHeight: "100%",
  },
  profileButton: {
    backgroundColor: "#34495E",
    marginTop: 20,
    paddingVertical: 20,
    borderRadius: 20,
    alignItems: "center",
    marginBottom: 40,
  },

  mainCard: {
    backgroundColor: "rgba(255,255,255,0.95)",

    borderRadius: 30,

    padding: 25,

    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 15,
    shadowOffset: {
      width: 0,
      height: 8,
    },

    elevation: 10,

    marginTop: 20,
    marginBottom: 40,
  },

  progressContainer: {
    width: "100%",
    height: 18,
    backgroundColor: "#E5E7E9",
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 12,
  },

  progressBar: {
    height: "100%",
    backgroundColor: "#2ECC71",
  },

  progressText: {
    fontSize: 16,
    marginBottom: 15,
    fontWeight: "bold",
    color: "#2E86DE",
  },

  explanationBox: {
    backgroundColor: "#FFF8DC",
    padding: 18,
    borderRadius: 20,
    marginTop: 25,
    width: "100%",
    marginBottom: 30,
  },

  explanationText: {
    fontSize: 16,
    color: "#444",
    lineHeight: 24,
  },

  xpText: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#F39C12",
  },

  lessonCount: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#7F8C8D",
    marginBottom: 20,
  },

  card: {
    width: "100%",
    backgroundColor: "#F8F9F9",

    padding: 35,

    borderRadius: 25,

    marginTop: 20,
    marginBottom: 25,

    borderWidth: 1,
    borderColor: "#EBEDEF",
  },

  sentence: {
    fontSize: 34,
    fontWeight: "bold",
    textAlign: "center",
    color: "#2E86DE",
    lineHeight: 48,
    marginBottom: 25,
  },

  instruction: {
    fontSize: 18,
    marginBottom: 30,
    textAlign: "center",
  },

  correctButton: {
    backgroundColor: "#2ECC71",
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: "center",
    marginTop: 20,
    width: "100%",
  },

  wrongButton: {
    backgroundColor: "#E74C3C",
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: "center",
    marginTop: 15,
    width: "100%",
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#2E86DE",
  },

  score: {
    fontSize: 28,
    marginBottom: 20,
  },

  message: {
    fontSize: 20,
    color: "#555",
  },
  speakButton: {
    backgroundColor: "#9B59B6",
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: "center",
    marginTop: 15,
    width: "100%",
  },
});
