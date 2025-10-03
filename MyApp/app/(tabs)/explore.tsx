

import api from "../services/api"
import React, { useState, useEffect } from "react";
import {
  View,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import axios from "axios";
import StatusDropdown from "../components/statusDropdown";
import DateRangePicker from "../components/dateRangerPicker";
import OrderCard from "../screen/orderScreen";
import { exportOrdersToExcel } from "../services/exporter";

// ✅ Convert UTC → IST
const convertToIST = (utcDate) => {
  try {
    return new Date(utcDate).toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return utcDate;
  }
};

export default function Explore() {
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [dateRange, setDateRange] = useState({ start: null, end: null });
  const [refreshing, setRefreshing] = useState(false);

  // 🔹 Fetch orders from backend
  const fetchOrders = async () => {
    try {
      const res = await api.get("/api/v1/orders");
      setOrders(res.data.data.orders || []);
    } catch (err) {
      console.error("❌ Failed to fetch orders:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // 🔹 Pull to refresh
  const onRefresh = () => {
    setRefreshing(true);
    fetchOrders();
  };

  // 🔹 Apply filters
  const filteredOrders = orders.filter((order) => {
    // Regex-safe search
    let matchesSearch = true;
    if (search) {
      try {
        const regex = new RegExp(search, "i");
        matchesSearch = regex.test(order._id);
      } catch {
        matchesSearch = order._id.includes(search);
      }
    }

    // Status filter
    const matchesStatus = status === "All" ? true : order.status === status;

    // Date range filter
    let matchesDate = true;
    if (dateRange.start && dateRange.end) {
      let start = new Date(dateRange.start);
      let end = new Date(dateRange.end);

      // Swap if reversed
      if (start > end) [start, end] = [end, start];

      const orderDate = new Date(order.order_created_at);
      matchesDate = orderDate >= start && orderDate <= end;
    }

    return matchesSearch && matchesStatus && matchesDate;
  });

  // 🔹 Loading state
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#6C63FF" />
        <Text style={styles.loadingText}>Fetching orders...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* 🔹 Purple Header with Search */}
      <View style={styles.header}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#666" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Search by OrderId"
            placeholderTextColor="#888"
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      {/* ✅ Status + Date Filter */}
      <StatusDropdown value={status} onValueChange={setStatus} />
      <DateRangePicker
        startDate={dateRange.start}
        endDate={dateRange.end}
        onChange={setDateRange}
      />

      {/* 📤 Export to Excel */}
      <TouchableOpacity
        style={styles.exportButton}
        onPress={() => exportOrdersToExcel(filteredOrders)}
      >
        <Ionicons name="download-outline" size={18} color="#fff" />
        <Text style={styles.exportText}>Export to Excel</Text>
      </TouchableOpacity>

      {/* 📋 Orders List OR Empty State */}
      {filteredOrders.length === 0 ? (
        <View style={styles.center}>
          <Ionicons name="file-tray-outline" size={40} color="#aaa" />
          <Text style={styles.emptyText}>No orders found</Text>
        </View>
      ) : (
        <FlatList
          data={filteredOrders}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <OrderCard
              order={{
                ...item,
                order_created_at: convertToIST(item.order_created_at),
              }}
            />
          )}
          contentContainerStyle={{ paddingBottom: 40 }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },

  header: {
    backgroundColor: "#6C63FF",
    paddingHorizontal: 16,
    paddingBottom: 30,
    paddingTop: 60,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 25,
    paddingHorizontal: 12,
    paddingVertical: 8,
    elevation: 4,
  },
  icon: { marginRight: 8 },
  input: { flex: 1, fontSize: 16, color: "#333", paddingVertical: 6 },

  exportButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 16,
    marginTop: 12,
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#6C63FF",
  },
  exportText: { marginLeft: 8, color: "#fff", fontWeight: "bold" },

  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { marginTop: 12, fontSize: 16, color: "#666" },
  emptyText: { marginTop: 8, fontSize: 16, color: "#666" },
});
