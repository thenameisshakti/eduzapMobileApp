import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const statuses = ["All", "Fulfilled", "Pickup Awaited", "Delivered"];

export default function StatusDropdown({ value, onValueChange }) {
  return (
    <View style={styles.container}>
      {statuses.map((status) => (
        <TouchableOpacity
          key={status}
          style={[
            styles.chip,
            value === status && styles.selectedChip,
            status === "Delivered" && value === "Delivered" && styles.delivered,
            status === "Fulfilled" && value === "Fulfilled" && styles.fulfilled,
            status === "Pickup Awaited" &&
              value === "Pickup Awaited" &&
              styles.pickup,
          ]}
          onPress={() => onValueChange(status)}
        >
          <Text
            style={[
              styles.chipText,
              value === status && styles.selectedText,
            ]}
          >
            {status}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginHorizontal: 16,
    marginTop: 16,
  },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: "#f2f2f2",
    margin: 6,
  },
  chipText: {
    fontSize: 14,
    color: "#333",
    fontWeight: "500",
  },
  selectedChip: {
    backgroundColor: "#333",
  },
  selectedText: {
    color: "#fff",
  },
  delivered: {
    backgroundColor: "#4CAF50", // green
  },
  fulfilled: {
    backgroundColor: "#2196F3", // blue
  },
  pickup: {
    backgroundColor: "#FFC107", // yellow
  },
});
