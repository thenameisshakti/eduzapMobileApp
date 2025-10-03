import React from "react";
import { View, Text, StyleSheet } from "react-native";

// Utility to convert UTC → IST
const convertToIST = (utcDate) => {
  if (!utcDate) return "N/A";
  const isoCheck = Date.parse(utcDate);
if (isNaN(isoCheck)) {
    // 🚀 Already formatted (like "16 Sept 2025, 3:45 pm")
    return utcDate;
  }
  console.log(utcDate)
  return new Date(utcDate).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default function OrderCard({ order }) {
  console.log(order)
  return (
    <View style={styles.card}>
      {/* Order ID */}
      <Text style={styles.orderId}>Order ID: {order._id}</Text>

      {/* Date (converted to IST) */}
      <Text style={styles.text}>
        Order Date: {convertToIST(order.order_created_at)} IST
      </Text>

      {/* Amount */}
      <Text style={styles.text}>Amount: ₹{order.order_amount}</Text>

      {/* Items */}
      <Text style={styles.text}>Order Items:</Text>
      {order.orderItems.map((item, index) => (
        <Text key={index} style={styles.itemText}>
          • {item.title}
        </Text>
      ))}

      {/* Status */}
      <View
        style={[
          styles.statusBadge,
          order.status === "Delivered"
            ? styles.delivered
            : order.status === "Fulfilled"
            ? styles.fulfilled
            : styles.pickup,
        ]}
      >
        <Text style={styles.statusText}>{order.status}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    borderRadius: 12,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  orderId: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 6,
    color: "#333",
  },
  text: {
    fontSize: 14,
    color: "#444",
    marginBottom: 4,
  },
  itemText: {
    fontSize: 13,
    color: "#555",
    marginLeft: 12,
  },
  statusBadge: {
    marginTop: 10,
    alignSelf: "flex-start",
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#fff",
  },
  delivered: { backgroundColor: "#4CAF50" },
  fulfilled: { backgroundColor: "#2196F3" },
  pickup: { backgroundColor: "#FFC107" },
});
