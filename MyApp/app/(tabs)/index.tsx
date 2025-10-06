import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function WelcomeScreen({}) {
  const router = useRouter();
  return (
    <View style={styles.container}>
      {/* 💬 Icon placeholder */}
      <View style={styles.iconBubble}>
        <Text style={styles.iconText}>💬</Text>
      </View>

      {/* Headline */}
      <Text style={styles.headline}>
        <Text style={styles.bold}>Login first , </Text>
        <Text style={styles.blue}>To create Cards</Text>
      </Text>

      {/* Subtext */}
      <Text style={styles.subText}>
        Please login to continue and create your response.
      </Text>

      {/* Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/screen/login")} // ✅ navigates to Login screen
      >
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
  },
  iconBubble: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#E6E6FA",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  iconText: {
    fontSize: 28,
  },
  headline: {
    fontSize: 28,
    textAlign: "center",
    marginBottom: 10,
    color: "#000",
  },
  bold: {
    fontWeight: "bold",
  },
  blue: {
    fontWeight: "bold",
    color: "#007AFF",
  },
  subText: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 30,
    paddingHorizontal: 30,
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 10,
    elevation: 3,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
