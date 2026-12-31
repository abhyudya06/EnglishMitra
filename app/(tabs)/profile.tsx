import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { signOut } from "firebase/auth";

import { auth } from "../../firebaseConfig";

export default function ProfileScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const user = auth.currentUser;

  const email = user?.email || "No email available";

  const name = user?.displayName || email.split("@")[0] || "English Learner";

  const initials = name
    .split(/[.\s_-]+/)
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout from English Mitra?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            try {
              setLoading(true);
              await signOut(auth);
              router.replace("/login");
            } catch (error) {
              Alert.alert(
                "Logout failed",
                "Something went wrong. Please try again.",
              );
            } finally {
              setLoading(false);
            }
          },
        },
      ],
    );
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      {/* Header */}
      <LinearGradient
        colors={["#173D7A", "#347ED5", "#5AA4EC"]}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>My Profile</Text>
        <Text style={styles.headerSubtitle}>Your English learning journey</Text>

        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>{initials || "EM"}</Text>
        </View>

        <Text style={styles.userName}>{name}</Text>
        <Text style={styles.userEmail}>{email}</Text>

        <View style={styles.memberBadge}>
          <Ionicons name="shield-checkmark" size={15} color="#FFFFFF" />
          <Text style={styles.memberText}>Registered Member</Text>
        </View>
      </LinearGradient>

      {/* Statistics */}
      <Text style={styles.sectionTitle}>Your Progress</Text>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Ionicons name="star" size={25} color="#F5AE35" />
          <Text style={styles.statValue}>120</Text>
          <Text style={styles.statLabel}>Total XP</Text>
        </View>

        <View style={styles.statCard}>
          <Ionicons name="flame" size={25} color="#F07843" />
          <Text style={styles.statValue}>5</Text>
          <Text style={styles.statLabel}>Day Streak</Text>
        </View>
      </View>

      {/* Learning information */}
      <Text style={styles.sectionTitle}>Learning Overview</Text>

      <View style={styles.infoCard}>
        <InfoRow icon="trophy-outline" title="Current Level" value="Level 2" />

        <InfoRow
          icon="book-outline"
          title="Lessons Completed"
          value="8 Lessons"
        />

        <InfoRow icon="analytics-outline" title="Accuracy" value="87%" last />
      </View>

      {/* Achievements */}
      <Text style={styles.sectionTitle}>Achievements</Text>

      <View style={styles.infoCard}>
        <Achievement
          icon="flame"
          title="5 Day Streak"
          subtitle="Consistency is the key!"
          color="#F07843"
        />

        <Achievement
          icon="star"
          title="120 XP Earned"
          subtitle="Keep collecting experience points"
          color="#E8A72E"
        />

        <Achievement
          icon="book"
          title="8 Lessons Completed"
          subtitle="You're making progress"
          color="#438DEB"
        />

        <Achievement
          icon="checkmark-circle"
          title="Daily Practice"
          subtitle="You completed your practice"
          color="#35A77A"
          last
        />
      </View>

      {/* Account */}
      <Text style={styles.sectionTitle}>Account Settings</Text>

      <View style={styles.infoCard}>
        <View style={styles.accountRow}>
          <View style={styles.accountIcon}>
            <Ionicons name="mail-outline" size={21} color="#347ED5" />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.accountTitle}>Email Address</Text>
            <Text style={styles.accountValue}>{email}</Text>
          </View>
        </View>

        <View style={styles.accountRow}>
          <View style={styles.accountIcon}>
            <Ionicons name="lock-closed-outline" size={21} color="#347ED5" />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.accountTitle}>Account Security</Text>
            <Text style={styles.accountValue}>Firebase Authentication</Text>
          </View>
        </View>
      </View>

      {/* Logout */}
      <TouchableOpacity
        style={styles.logoutButton}
        onPress={handleLogout}
        disabled={loading}
        activeOpacity={0.8}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <>
            <Ionicons name="log-out-outline" size={22} color="#FFFFFF" />
            <Text style={styles.logoutText}>Logout</Text>
          </>
        )}
      </TouchableOpacity>

      <Text style={styles.footer}>English Mitra • Learn • Speak • Grow</Text>
    </ScrollView>
  );
}

function InfoRow({
  icon,
  title,
  value,
  last = false,
}: {
  icon: any;
  title: string;
  value: string;
  last?: boolean;
}) {
  return (
    <View style={[styles.infoRow, last && styles.noBorder]}>
      <Ionicons name={icon} size={23} color="#347ED5" />
      <Text style={styles.infoTitle}>{title}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

function Achievement({
  icon,
  title,
  subtitle,
  color,
  last = false,
}: {
  icon: any;
  title: string;
  subtitle: string;
  color: string;
  last?: boolean;
}) {
  return (
    <View style={[styles.achievementRow, last && styles.noBorder]}>
      <View style={[styles.achievementIcon, { backgroundColor: color + "18" }]}>
        <Ionicons name={icon} size={23} color={color} />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.achievementTitle}>{title}</Text>
        <Text style={styles.achievementSubtitle}>{subtitle}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F7FD",
  },
  content: {
    paddingBottom: 35,
  },
  header: {
    paddingTop: 55,
    paddingBottom: 35,
    paddingHorizontal: 25,
    alignItems: "center",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTitle: {
    fontSize: 25,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  headerSubtitle: {
    color: "#DCEBFF",
    fontSize: 13,
    marginTop: 6,
  },
  avatarContainer: {
    width: 95,
    height: 95,
    borderRadius: 48,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 25,
    borderWidth: 4,
    borderColor: "#C7E0FF",
  },
  avatarText: {
    color: "#2457A7",
    fontSize: 30,
    fontWeight: "900",
  },
  userName: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "800",
    marginTop: 14,
  },
  userEmail: {
    color: "#DCEBFF",
    fontSize: 13,
    marginTop: 5,
  },
  memberBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#FFFFFF25",
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 14,
  },
  memberText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "600",
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#193B70",
    marginTop: 27,
    marginBottom: 14,
    marginHorizontal: 20,
  },
  statsContainer: {
    flexDirection: "row",
    gap: 13,
    marginHorizontal: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 20,
    alignItems: "center",
    elevation: 2,
  },
  statValue: {
    fontSize: 25,
    fontWeight: "800",
    color: "#193B70",
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: "#8492A6",
    marginTop: 4,
  },
  infoCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    paddingHorizontal: 17,
    borderRadius: 18,
    elevation: 2,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 19,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#EEF2F7",
  },
  noBorder: {
    borderBottomWidth: 0,
  },
  infoTitle: {
    flex: 1,
    fontSize: 13,
    fontWeight: "600",
    color: "#53647A",
  },
  infoValue: {
    fontSize: 13,
    fontWeight: "800",
    color: "#193B70",
  },
  achievementRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    gap: 13,
    borderBottomWidth: 1,
    borderBottomColor: "#EEF2F7",
  },
  achievementIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
  },
  achievementTitle: {
    color: "#193B70",
    fontWeight: "700",
    fontSize: 13,
  },
  achievementSubtitle: {
    color: "#8A98AB",
    fontSize: 11,
    marginTop: 4,
  },
  accountRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#EEF2F7",
  },
  accountIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#EDF5FF",
    justifyContent: "center",
    alignItems: "center",
  },
  accountTitle: {
    fontSize: 13,
    color: "#193B70",
    fontWeight: "700",
  },
  accountValue: {
    fontSize: 11,
    color: "#8492A6",
    marginTop: 4,
  },
  logoutButton: {
    backgroundColor: "#E74C5B",
    marginHorizontal: 20,
    marginTop: 28,
    height: 55,
    borderRadius: 15,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  logoutText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  footer: {
    textAlign: "center",
    color: "#9AA8BA",
    fontSize: 11,
    marginTop: 25,
  },
});
