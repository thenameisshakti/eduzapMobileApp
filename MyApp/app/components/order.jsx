import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function OrderCard({ customer, status, date }) {
  return (
    <View style={styles.card}>
      <Text style={styles.customer}>{customer}</Text>
      <Text>Status: {status}</Text>
      <Text>Date: {date}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 16,
    marginBottom: 10,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  customer: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
});
