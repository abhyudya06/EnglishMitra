import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const categories = [
  {
    title: "Grammar",
    subtitle: "Master English grammar",
    icon: "book-outline" as const,
    color: "#6C63FF",
  },
  {
    title: "Vocabulary",
    subtitle: "Discover new words",
    icon: "library-outline" as const,
    color: "#16A085",
  },
  {
    title: "Pronunciation",
    subtitle: "Improve your speaking",
    icon: "mic-outline" as const,
    color: "#E67E22",
  },
  {
    title: "Challenges",
    subtitle: "Test your English",
    icon: "trophy-outline" as const,
    color: "#E84393",
  },
];

export default function ExploreScreen() {
  const router = useRouter();
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.greeting}>DISCOVER</Text>
        <Text style={styles.heading}>Explore English</Text>
        <Text style={styles.description}>
          Discover new ways to improve your English every day.
        </Text>
      </View>

      <View style={styles.banner}>
        <View style={styles.bannerText}>
          <Text style={styles.bannerLabel}>YOUR NEXT STEP</Text>
          <Text style={styles.bannerTitle}>
            Become more confident in English.
          </Text>
          <Text style={styles.bannerSubtitle}>Learn something new today!</Text>
        </View>
        <Ionicons name="rocket-outline" size={55} color="#FFFFFF" />
      </View>

      <Text style={styles.sectionTitle}>Explore categories</Text>

      <View style={styles.grid}>
        {categories.map((item) => (
          <TouchableOpacity
            key={item.title}
            style={styles.card}
            activeOpacity={0.8}
            onPress={() => {
              if (item.title === "Grammar") {
                router.push("/grammar");
              } else if (item.title === "Pronunciation") {
                router.push("/pronunciation");
              } else {
                Alert.alert(item.title, "Coming soon!");
              }
            }}
          >
            <View
              style={[
                styles.iconContainer,
                { backgroundColor: item.color + "22" },
              ]}
            >
              <Ionicons name={item.icon} size={29} color={item.color} />
            </View>

            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardSubtitle}>{item.subtitle}</Text>

            <Ionicons
              name="arrow-forward-circle-outline"
              size={23}
              color="#999999"
              style={styles.arrow}
            />
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.bottomMessage}>
        <Ionicons name="sparkles-outline" size={22} color="#A78BFA" />
        <Text style={styles.bottomText}>
          Small steps every day lead to big improvements.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
  },
  content: {
    padding: 22,
    paddingTop: 30,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 25,
  },
  greeting: {
    color: "#A78BFA",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 2,
    marginBottom: 10,
  },
  heading: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "800",
  },
  description: {
    color: "#A1A1AA",
    fontSize: 15,
    lineHeight: 23,
    marginTop: 9,
  },
  banner: {
    backgroundColor: "#5145CD",
    borderRadius: 20,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  bannerText: {
    flex: 1,
    marginRight: 10,
  },
  bannerLabel: {
    color: "#DCD6FF",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5,
  },
  bannerTitle: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "800",
    marginTop: 9,
    lineHeight: 25,
  },
  bannerSubtitle: {
    color: "#E5E0FF",
    fontSize: 12,
    marginTop: 8,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "700",
    marginBottom: 17,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 14,
  },
  card: {
    width: "47%",
    minHeight: 165,
    backgroundColor: "#202024",
    borderRadius: 17,
    padding: 15,
    borderWidth: 1,
    borderColor: "#303036",
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },
  cardTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  cardSubtitle: {
    color: "#A1A1AA",
    fontSize: 11,
    marginTop: 6,
    lineHeight: 17,
  },
  arrow: {
    alignSelf: "flex-end",
    marginTop: 9,
  },
  bottomMessage: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#202024",
    borderRadius: 14,
    padding: 15,
    marginTop: 25,
    gap: 10,
  },
  bottomText: {
    color: "#C4B5FD",
    fontSize: 12,
    flex: 1,
  },
});
