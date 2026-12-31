import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { onAuthStateChanged } from "firebase/auth";
import React, { useEffect, useRef, useState } from "react";
import { Animated, Easing, StyleSheet, Text, View } from "react-native";
import { auth } from "../firebaseConfig";

export default function SplashScreen() {
  const router = useRouter();

  const [authReady, setAuthReady] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [animationDone, setAnimationDone] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.7)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsLoggedIn(!!user);
      setAuthReady(true);
    });

    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        tension: 60,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1000,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      setAnimationDone(true);
    }, 3000);

    return () => {
      unsubscribe();
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (authReady && animationDone) {
      if (isLoggedIn) {
        router.replace("/(tabs)");
      } else {
        router.replace("/login");
      }
    }
  }, [authReady, animationDone, isLoggedIn]);

  return (
    <LinearGradient
      colors={["#101B3D", "#2457A7", "#458BDE"]}
      style={styles.container}
    >
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }, { translateY: slideAnim }],
          },
        ]}
      >
        <View style={styles.logoCircle}>
          <Text style={styles.logo}>EM</Text>
        </View>

        <Text style={styles.title}>English Mitra</Text>

        <Text style={styles.subtitle}>Your Everyday English Companion</Text>

        <View style={styles.loader}>
          <View style={styles.loaderDot} />
          <View style={styles.loaderDot} />
          <View style={styles.loaderDot} />
        </View>
      </Animated.View>

      <Text style={styles.footer}>LEARN • SPEAK • GROW</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    alignItems: "center",
  },
  logoCircle: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 25,
    elevation: 10,
  },
  logo: {
    fontSize: 34,
    fontWeight: "900",
    color: "#2457A7",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
    letterSpacing: 1,
  },
  subtitle: {
    color: "#DCEBFF",
    fontSize: 14,
    marginTop: 10,
  },
  loader: {
    flexDirection: "row",
    marginTop: 40,
    gap: 8,
  },
  loaderDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#FFFFFF",
  },
  footer: {
    position: "absolute",
    bottom: 45,
    color: "#DCEBFF",
    fontSize: 11,
    letterSpacing: 3,
  },
});
