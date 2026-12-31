import React, { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import {
    createUserWithEmailAndPassword,
    sendPasswordResetEmail,
    signInWithEmailAndPassword,
} from "firebase/auth";

import { useRouter } from "expo-router";
import { auth } from "../firebaseConfig";

export default function LoginScreen() {
  const router = useRouter();

  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAuth = async () => {
    if (!email.trim() || !password) {
      Alert.alert("Missing details", "Please enter email and password.");
      return;
    }

    if (password.length < 6) {
      Alert.alert(
        "Invalid password",
        "Password must be at least 6 characters.",
      );
      return;
    }

    try {
      setLoading(true);

      if (isSignup) {
        await createUserWithEmailAndPassword(auth, email.trim(), password);
        Alert.alert("Welcome!", "Your account has been created.");
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      }

      router.replace("/(tabs)");
    } catch (error: any) {
      Alert.alert(
        "Authentication failed",
        error.message || "Something went wrong.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email.trim()) {
      Alert.alert("Enter email", "Enter your email address first.");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email.trim());
      Alert.alert("Email sent", "Check your inbox for the reset link.");
    } catch (error: any) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <LinearGradient
      colors={["#F1F6FF", "#FFFFFF", "#EAF2FF"]}
      style={styles.container}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.logoContainer}>
            <LinearGradient colors={["#2457A7", "#438DEB"]} style={styles.logo}>
              <Ionicons name="school" size={42} color="#FFFFFF" />
            </LinearGradient>

            <Text style={styles.brand}>English Mitra</Text>
            <Text style={styles.tagline}>Your Everyday English Companion</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.heading}>
              {isSignup ? "Create Account" : "Welcome Back!"}
            </Text>

            <Text style={styles.description}>
              {isSignup
                ? "Start your English learning journey today."
                : "Continue your journey towards confident English."}
            </Text>

            <Text style={styles.label}>Email Address</Text>

            <View style={styles.inputContainer}>
              <Ionicons name="mail-outline" size={20} color="#718096" />
              <TextInput
                style={styles.input}
                placeholder="Enter your email"
                placeholderTextColor="#A0AEC0"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
              />
            </View>

            <Text style={styles.label}>Password</Text>

            <View style={styles.inputContainer}>
              <Ionicons name="lock-closed-outline" size={20} color="#718096" />

              <TextInput
                style={styles.input}
                placeholder="Enter your password"
                placeholderTextColor="#A0AEC0"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoComplete={isSignup ? "new-password" : "current-password"}
              />

              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons
                  name={showPassword ? "eye-off-outline" : "eye-outline"}
                  size={21}
                  color="#718096"
                />
              </TouchableOpacity>
            </View>

            {!isSignup && (
              <TouchableOpacity
                style={styles.forgot}
                onPress={handleForgotPassword}
              >
                <Text style={styles.forgotText}>Forgot Password?</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              style={styles.button}
              onPress={handleAuth}
              disabled={loading}
            >
              <LinearGradient
                colors={["#2457A7", "#438DEB"]}
                style={styles.buttonGradient}
              >
                {loading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.buttonText}>
                    {isSignup ? "Create Account" : "Login"}
                  </Text>
                )}
              </LinearGradient>
            </TouchableOpacity>

            <View style={styles.switchContainer}>
              <Text style={styles.switchText}>
                {isSignup
                  ? "Already have an account? "
                  : "Don't have an account? "}
              </Text>

              <TouchableOpacity onPress={() => setIsSignup(!isSignup)}>
                <Text style={styles.switchLink}>
                  {isSignup ? "Login" : "Sign Up"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.footer}>LEARN • SPEAK • GROW</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 35,
  },
  logo: {
    width: 85,
    height: 85,
    borderRadius: 27,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  brand: {
    fontSize: 29,
    fontWeight: "800",
    color: "#193B70",
  },
  tagline: {
    fontSize: 13,
    color: "#718096",
    marginTop: 6,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 24,
    elevation: 5,
    shadowColor: "#2457A7",
    shadowOpacity: 0.08,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 5 },
  },
  heading: {
    fontSize: 25,
    fontWeight: "800",
    color: "#193B70",
  },
  description: {
    fontSize: 13,
    color: "#718096",
    marginTop: 8,
    marginBottom: 25,
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#344563",
    marginBottom: 9,
    marginTop: 12,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F8FD",
    borderWidth: 1,
    borderColor: "#E3EAF5",
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 54,
  },
  input: {
    flex: 1,
    marginLeft: 10,
    color: "#24344D",
    fontSize: 14,
  },
  forgot: {
    alignSelf: "flex-end",
    marginTop: 14,
  },
  forgotText: {
    color: "#2867BA",
    fontSize: 12,
    fontWeight: "700",
  },
  button: {
    marginTop: 25,
    borderRadius: 12,
    overflow: "hidden",
  },
  buttonGradient: {
    height: 53,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 16,
  },
  switchContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 24,
    flexWrap: "wrap",
  },
  switchText: {
    color: "#718096",
    fontSize: 13,
  },
  switchLink: {
    color: "#2867BA",
    fontWeight: "800",
    fontSize: 13,
  },
  footer: {
    textAlign: "center",
    color: "#8A9AB3",
    fontSize: 10,
    letterSpacing: 3,
    marginTop: 35,
  },
});
