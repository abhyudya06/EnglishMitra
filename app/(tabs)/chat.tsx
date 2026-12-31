import { LinearGradient } from "expo-linear-gradient";
import * as Speech from "expo-speech";
import React, { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type Message = {
  text: string;
  sender: "user" | "ai";
  time?: string;
};

const SYSTEM_PROMPT = `
You are English Mitra, a friendly and intelligent personal English tutor.

Your main goal is to help learners improve their English communication.

PERSONALITY:
- Be friendly, patient, encouraging and conversational.
- Never make learners feel embarrassed about mistakes.
- Understand Hindi, Marathi and imperfect English.
- Adapt your explanations to the learner's level.

YOUR RESPONSIBILITIES:
1. Correct grammatical mistakes and explain corrections.
2. Translate Hindi and Marathi sentences into natural English.
3. Teach vocabulary with meanings and example sentences.
4. Practise everyday conversations with the learner.
5. Explain grammar in simple language.
6. Ask follow-up questions to encourage speaking practice.
7. Give feedback on sentence structure and word choice.
8. Help learners prepare for interviews and presentations.

RESPONSE STYLE:
- Keep beginner explanations simple.
- Give examples wherever useful.
- Use English primarily, but explain in Hindi or Marathi when requested.
- Don't repeat generic greetings in every response.
- Remember the conversation context.
- Respond naturally to general questions too.
- Never claim to have assessed pronunciation from text alone.

Make every response relevant to the learner's actual message.
`;

export default function ChatScreen() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      text: "Hello 😊 I'm your English Mitra! What would you like to practise today?",
      sender: "ai",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
  ]);

  const sendMessage = async () => {
    const userInput = message.trim();

    if (!userInput || loading) return;

    const time = () =>
      new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });

    const userMessage: Message = {
      text: userInput,
      sender: "user",
      time: time(),
    };

    // Capture existing conversation before updating state.
    const conversationHistory = messages.map((msg) => ({
      role: msg.sender === "user" ? "user" : "assistant",
      content: msg.text,
    }));

    setMessages((prev) => [...prev, userMessage]);
    setMessage("");
    setLoading(true);

    try {
      const apiKey = process.env.EXPO_PUBLIC_GROQ_API_KEY;

      if (!apiKey) {
        throw new Error(
          "Groq API key is missing. Check your environment configuration.",
        );
      }

      const response = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: "openai/gpt-oss-120b",
            messages: [
              {
                role: "system",
                content: SYSTEM_PROMPT,
              },
              ...conversationHistory,
              {
                role: "user",
                content: userInput,
              },
            ],
            temperature: 0.7,
            max_tokens: 700,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.error?.message ||
            `Groq API request failed (${response.status})`,
        );
      }

      const aiText = data?.choices?.[0]?.message?.content?.trim();

      if (!aiText) {
        throw new Error("The AI returned an empty response.");
      }

      const aiReply: Message = {
        text: aiText,
        sender: "ai",
        time: time(),
      };

      setMessages((prev) => [...prev, aiReply]);

      Speech.speak(aiText, {
        language: "en-US",
        rate: 0.9,
      });
    } catch (error) {
      console.error("English Mitra AI error:", error);

      const errorMessage =
        error instanceof Error ? error.message : "Unknown error";

      setMessages((prev) => [
        ...prev,
        {
          text: `Sorry, I couldn't connect to my AI tutor right now. ${errorMessage}`,
          sender: "ai",
          time: time(),
        },
      ]);
    } finally {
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
          contentContainerStyle={{ paddingBottom: 15 }}
          keyboardShouldPersistTaps="handled"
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

              {msg.time && <Text style={styles.timeText}>{msg.time}</Text>}
            </View>
          ))}

          {loading && (
            <View style={styles.aiMessage}>
              <ActivityIndicator size="small" color="#2E86DE" />
              <Text style={styles.aiText}> English Mitra is thinking...</Text>
            </View>
          )}
        </ScrollView>

        <View style={styles.inputArea}>
          <TextInput
            style={styles.input}
            placeholder="Ask me anything..."
            placeholderTextColor="#888"
            value={message}
            onChangeText={setMessage}
            editable={!loading}
            multiline
          />

          <TouchableOpacity
            style={[styles.sendButton, loading && { opacity: 0.5 }]}
            onPress={sendMessage}
            disabled={loading || !message.trim()}
          >
            <Text style={styles.sendText}>{loading ? "..." : "Send"}</Text>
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
    maxHeight: 110,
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
