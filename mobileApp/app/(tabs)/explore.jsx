
// import React, { useState, useEffect } from "react";
// import {
//   View,
//   FlatList,
//   Text,
//   TextInput,
//   ActivityIndicator,
//   StyleSheet,
//   TouchableOpacity,
//   RefreshControl,
// } from "react-native";
// import { Ionicons } from "@expo/vector-icons";
// import StatusDropdown from "../components/statusDropdown";
// import DateRangePicker from "../components/dateRangePicker";
// import OrderCard from "../screen/orderScreen";
// import api from "../services/api"; // axios instance

// export default function Explore() {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState("");
//   const [status, setStatus] = useState("All");
//   const [dateRange, setDateRange] = useState({ start: null, end: null });
//   const [refreshing, setRefreshing] = useState(false);

//   // 🔹 Fetch orders with backend filters
//   const fetchOrders = async (customFilters = {}) => {
//   try {
//     setLoading(true);

//     // ✅ Explicitly clean undefined fields
//     const params = {};
//     if (customFilters.search || search) params.search = customFilters.search ?? search;
//     if ((customFilters.status ?? status) && (customFilters.status ?? status) !== "All") {
//       params.status = customFilters.status ?? status;
//     }
//     if (customFilters.startDate ?? dateRange.start) {
//       params.startDate = customFilters.startDate ?? dateRange.start;
//     }
//     if (customFilters.endDate ?? dateRange.end) {
//       params.endDate = customFilters.endDate ?? dateRange.end;
//     }

//     console.log("📤 Sending filters to backend:", params);

//     // ✅ Use full URL temporarily to test
//     const res = await api.get("http://10.102.107.156:6000/api/v1/orders", { params });

//     console.log("✅ Orders received:", res.data?.data?.orders?.length);
//     setOrders(res.data?.data?.orders || []);
//   } catch (err) {
//     console.error("❌ Fetch failed:", err.message);
//   } finally {
//     setLoading(false);
//     setRefreshing(false);
//   }
// };


//   // Initial load
//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   // 🔄 Refresh
//   const onRefresh = () => {
//     setRefreshing(true);
//     fetchOrders();
//   };

//   // 🔄 Refetch when filters change
//   useEffect(() => {
//     fetchOrders({
//       status,
//       startDate: dateRange.start,
//       endDate: dateRange.end,
//     });
//   }, [status, dateRange]);

//   return (
//     <View style={styles.container}>
//       {/* 🔹 Search Bar */}
//       <View style={styles.header}>
//         <View style={styles.searchContainer}>
//           <Ionicons name="search" size={20} color="#666" style={styles.icon} />
//           <TextInput
//             style={styles.input}
//             placeholder="Search by Order ID"
//             placeholderTextColor="#888"
//             value={search}
//             onChangeText={setSearch}
//             onSubmitEditing={() => fetchOrders({ search })}
//           />
//         </View>
//       </View>

//       {/* 🔹 Filters */}
//       <StatusDropdown
//         value={status}
//         onValueChange={(val) => {
//           setStatus(val);
//           fetchOrders({ status: val });
//         }}
//       />

//       <DateRangePicker
//         startDate={dateRange.start}
//         endDate={dateRange.end}
//         onChange={(val) => {
//           setDateRange(val);
//           fetchOrders({ startDate: val.start, endDate: val.end });
//         }}
//       />

//       {/* 🔹 List or Loading */}
//       {loading ? (
//         <View style={styles.center}>
//           <ActivityIndicator size="large" color="#6C63FF" />
//           <Text style={styles.loadingText}>Fetching orders...</Text>
//         </View>
//       ) : orders.length === 0 ? (
//         <View style={styles.center}>
//           <Ionicons name="file-tray-outline" size={36} color="#aaa" />
//           <Text>No orders found</Text>
//         </View>
//       ) : (
//         <FlatList
//           data={orders}
//           keyExtractor={(item) => item._id}
//           renderItem={({ item }) => <OrderCard order={item} />}
//           refreshControl={
//             <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
//           }
//         />
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#f9f9f9" },
//   header: {
//     backgroundColor: "#6C63FF",
//     paddingHorizontal: 16,
//     paddingBottom: 30,
//     paddingTop: 60,
//     borderBottomLeftRadius: 20,
//     borderBottomRightRadius: 20,
//   },
//   searchContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#fff",
//     borderRadius: 25,
//     paddingHorizontal: 12,
//     paddingVertical: 8,
//   },
//   icon: { marginRight: 8 },
//   input: { flex: 1, fontSize: 16, color: "#333", paddingVertical: 6 },
//   center: { flex: 1, justifyContent: "center", alignItems: "center" },
//   loadingText: { marginTop: 8, color: "#555" },
// });

import React, { useState, useEffect } from "react";
import {
  View,
  FlatList,
  Text,
  TextInput,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import StatusDropdown from "../components/statusDropdown";
import DateRangePicker from "../components/dateRangePicker";
import OrderCard from "../screen/orderScreen";
import api from "../services/api";
import { exportOrdersToExcel } from "../services/exporter"; // ✅ Added import

export default function Explore() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [dateRange, setDateRange] = useState({ start: null, end: null });
  const [refreshing, setRefreshing] = useState(false);

  // 🔹 Fetch orders with backend filters
  const fetchOrders = async (customFilters = {}) => {
    try {
      setLoading(true);

      const params = {};
      if (customFilters.search || search)
        params.search = customFilters.search ?? search;

      const selectedStatus = customFilters.status ?? status;
      if (selectedStatus && selectedStatus !== "All") params.status = selectedStatus;

      if (customFilters.startDate ?? dateRange.start)
        params.startDate = customFilters.startDate ?? dateRange.start;
      if (customFilters.endDate ?? dateRange.end)
        params.endDate = customFilters.endDate ?? dateRange.end;

      console.log("📤 Sending filters to backend:", params);

      const res = await api.get("http://10.102.107.156:6000/api/v1/orders", { params });
    //   const res = await api.get("http:localhost:6000/api/v1/orders", { params });



      console.log("✅ Orders received:", res.data?.data?.orders?.length);
      setOrders(res.data?.data?.orders || []);
    } catch (err) {
      console.error("❌ Fetch failed:", err.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchOrders();
  }, []);

  // 🔄 Refresh
  const onRefresh = () => {
    setRefreshing(true);
    fetchOrders();
  };

  // 🔄 Refetch when filters change
  useEffect(() => {
    fetchOrders({
      status,
      startDate: dateRange.start,
      endDate: dateRange.end,
    });
  }, [status, dateRange]);

  return (
    <View style={styles.container}>
      {/* 🔹 Header with Search + Export */}
      <View style={styles.header}>
        <View style={styles.searchRow}>
          {/* 🔍 Search Input */}
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color="#666" style={styles.icon} />
            <TextInput
              style={styles.input}
              placeholder="Search by Order ID"
              placeholderTextColor="#888"
              value={search}
              onChangeText={setSearch}
              onSubmitEditing={() => fetchOrders({ search })}
            />
          </View>

          {/* 📤 Export Button */}
          <TouchableOpacity
            style={styles.exportBtn}
            onPress={() => exportOrdersToExcel(orders)}
          >
            <Ionicons name="download-outline" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      {/* 🔹 Filters */}
      <StatusDropdown
        value={status}
        onValueChange={(val) => {
          setStatus(val);
          fetchOrders({ status: val });
        }}
      />

      <DateRangePicker
        startDate={dateRange.start}
        endDate={dateRange.end}
        onChange={(val) => {
          setDateRange(val);
          fetchOrders({ startDate: val.start, endDate: val.end });
        }}
      />

      {/* 🔹 List or Loading */}
      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#6C63FF" />
          <Text style={styles.loadingText}>Fetching orders...</Text>
        </View>
      ) : orders.length === 0 ? (
        <View style={styles.center}>
          <Ionicons name="file-tray-outline" size={36} color="#aaa" />
          <Text>No orders found</Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => <OrderCard order={item} />}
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
    paddingBottom: 25,
    paddingTop: 60,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },

  searchRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  searchContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 25,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 10,
  },

  icon: { marginRight: 8 },
  input: { flex: 1, fontSize: 16, color: "#333", paddingVertical: 6 },

  exportBtn: {
    backgroundColor: "#4E46DC",
    padding: 10,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
  },

  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { marginTop: 8, color: "#555" },
});

