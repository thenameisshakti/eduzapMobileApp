import React, { useState } from "react";
import { View, TextInput, StyleSheet, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Explore() {
  const [search, setSearch] = useState("");

  return (
    <View style={styles.container}>
      {/* 🔹 Purple Header */}
      <View style={styles.header}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#666" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Search"
            placeholderTextColor="#888"
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      {/* Example Sections (Recent, Suggestions, etc.) */}
      <View style={styles.section}>
        <View style={styles.row}>
          <Text style={styles.sectionTitle}>Recent</Text>
          <Text style={styles.clearBtn}>Clear all</Text>
        </View>
        <View style={styles.tags}>
          <Text style={styles.tag}>Savings Accounts</Text>
          <Text style={styles.tag}>Home Decor</Text>
          <Text style={styles.tag}>Pet Food</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  // Header with purple background
  header: {
    backgroundColor: "#6C63FF",
    paddingVertical: 24,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 4, // shadow for Android
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
  },

  // Search bar inside header
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 25,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  icon: { marginRight: 6 },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#333",
    paddingVertical: 8,
  },

  // Section styles
  section: { padding: 16 },
  row: { flexDirection: "row", justifyContent: "space-between" },
  sectionTitle: { fontSize: 18, fontWeight: "bold", color: "#333" },
  clearBtn: { fontSize: 14, fontWeight: "500", color: "red" },

  // Tags like "Recent" chips
  tags: { flexDirection: "row", flexWrap: "wrap", marginTop: 10 },
  tag: {
    backgroundColor: "#f2f2f2",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
    fontSize: 14,
    color: "#333",
  },
});
