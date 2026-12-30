import { LinearGradient } from "expo-linear-gradient";
import * as Speech from "expo-speech";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function ChatScreen() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<any[]>([
    {
      text: "Hello 😊 I am here to help you learn English.",
      sender: "ai",
    },
  ]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = {
      text: message,
      sender: "user",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMessage]);

    const userInput = message;

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.EXPO_PUBLIC_GROQ_API_KEY}`,
          },
          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: [
              {
                role: "system",
                content:
                  "You are a friendly English teacher helping Indian beginners learn spoken English. The user may speak in Marathi, Hindi, or broken English. Translate their sentences into simple English, correct mistakes politely, explain naturally, and encourage confidence. Keep responses short and beginner-friendly.",
              },

              ...messages.map((msg) => ({
                role: msg.sender === "user" ? "user" : "assistant",
                content: msg.text,
              })),

              {
                role: "user",
                content: userInput,
              },
            ],
          }),
        },
      );

      const data = await response.json();

      console.log(data);

      const aiText =
        data?.choices?.[0]?.message?.content ||
        "Hello! I am ready to help you learn English 😊";

      const aiReply = {
        text: aiText,
        sender: "ai",
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((prev) => [...prev, aiReply]);
      Speech.speak(aiText);

      setLoading(false);
    } catch (error) {
      console.log(error);

      const errorReply = {
        text: "Something went wrong.",
        sender: "ai",
      };

      setMessages((prev) => [...prev, errorReply]);
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <LinearGradient
        colors={["#E8F8F5", "#D6EAF8", "#EBDEF0"]}
        style={styles.container}
      >
        <ScrollView
          style={styles.chatArea}
          ref={(ref) => {
            if (ref) {
              ref.scrollToEnd({ animated: true });
            }
          }}
        >
          {messages.map((msg, index) => (
            <View
              key={index}
              style={
                msg.sender === "ai" ? styles.aiMessage : styles.userMessage
              }
            >
              <Text
                style={msg.sender === "user" ? styles.userText : styles.aiText}
              >
                {msg.text}
              </Text>
              <Text style={styles.timeText}>{msg.time}</Text>
            </View>
          ))}
          {loading && (
            <View style={styles.aiMessage}>
              <Text style={styles.aiText}>AI is typing... </Text>
            </View>
          )}
        </ScrollView>
        <View style={styles.inputArea}>
          <TextInput
            style={styles.input}
            placeholder="Type here..."
            value={message}
            onChangeText={setMessage}
          />

          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <Text style={styles.sendText}>Send</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 55,
  },
  timeText: {
    fontSize: 11,
    color: "#666",
    marginTop: 5,
    alignSelf: "flex-end",
  },

  header: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#2E86DE",
  },

  chatArea: {
    flex: 1,
    paddingHorizontal: 15,
  },

  aiMessage: {
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 22,
    marginBottom: 15,
    alignSelf: "flex-start",
    maxWidth: "82%",

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },

  userMessage: {
    backgroundColor: "#2E86DE",
    padding: 16,
    borderRadius: 22,
    marginBottom: 15,
    alignSelf: "flex-end",
    maxWidth: "82%",

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },

  aiText: {
    color: "#000",
    fontSize: 16,
  },

  userText: {
    color: "#fff",
    fontSize: 16,
  },

  inputArea: {
    flexDirection: "row",
    padding: 12,
    backgroundColor: "transparent",
    alignItems: "center",
  },

  input: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 14,
    fontSize: 16,

    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },

  sendButton: {
    backgroundColor: "#2ECC71",
    marginLeft: 10,
    paddingHorizontal: 22,
    justifyContent: "center",
    borderRadius: 18,
    height: 52,
  },
  sendText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});
