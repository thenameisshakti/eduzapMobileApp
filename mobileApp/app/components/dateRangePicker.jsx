import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Calendar } from "react-native-calendars";
import { Ionicons } from "@expo/vector-icons";

export default function DateRangePicker({ startDate, endDate, onChange }) {
  const [showCalendar, setShowCalendar] = useState(false);

  // 🔹 Generate marked dates (highlight range)
  const getMarkedDates = () => {
    let marked = {};
    if (startDate && endDate) {
      let start = new Date(startDate);
      let end = new Date(endDate);
      let current = new Date(start);

      while (current <= end) {
        const dateStr = current.toISOString().split("T")[0];
        marked[dateStr] = {
          color: "#00C4A7",
          textColor: "white",
        };
        current.setDate(current.getDate() + 1);
      }
      marked[start.toISOString().split("T")[0]].startingDay = true;
      marked[end.toISOString().split("T")[0]].endingDay = true;
    } else if (startDate) {
      marked[startDate] = {
        selected: true,
        color: "#00C4A7",
        textColor: "white",
      };
    }
    return marked;
  };

  // 🔹 Handle date selection
  const handleDayPress = (day) => {
    if (!startDate || (startDate && endDate)) {
      onChange({ start: day.dateString, end: null });
    } else {
      if (new Date(day.dateString) < new Date(startDate)) {
        onChange({ start: day.dateString, end: startDate });
      } else {
        onChange({ start: startDate, end: day.dateString });
      }
      setShowCalendar(false); // close after selecting end
    }
  };

  // 🔹 Handle clear filter
  const handleClear = () => {
    onChange({ start: null, end: null });
    setShowCalendar(false);
  };

  return (
    <View style={styles.wrapper}>
      {/* Date buttons */}
      <View style={styles.row}>
        <TouchableOpacity
          style={styles.dateButton}
          onPress={() => setShowCalendar(!showCalendar)}
        >
          <Ionicons name="calendar-outline" size={18} color="#00C4A7" />
          <Text style={styles.dateText}>
            {startDate || "Start Date"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.dateButton}
          onPress={() => setShowCalendar(!showCalendar)}
        >
          <Ionicons name="calendar" size={18} color="#00C4A7" />
          <Text style={styles.dateText}>
            {endDate || "End Date"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Calendar */}
      {showCalendar && (
        <View>
          <Calendar
            markingType="period"
            markedDates={getMarkedDates()}
            onDayPress={handleDayPress}
            theme={{
              todayTextColor: "#00C4A7",
              selectedDayBackgroundColor: "#00C4A7",
              arrowColor: "#00C4A7",
              textDayFontWeight: "500",
              textMonthFontSize: 18,
              textMonthFontWeight: "bold",
              textDayHeaderFontSize: 14,
            }}
            style={styles.calendar}
          />

          {/* Clear Filter button */}
          <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
            <Ionicons name="close-circle-outline" size={18} color="#fff" />
            <Text style={styles.clearText}>Clear Filter</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: 16,
    marginTop: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  dateButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    elevation: 2,
    flex: 1,
    marginHorizontal: 4,
  },
  dateText: {
    marginLeft: 6,
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
  },
  calendar: {
    borderRadius: 16,
    marginTop: 12,
    elevation: 3,
    backgroundColor: "#fff",
    paddingBottom: 10,
  },
  clearButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    marginHorizontal: 40,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: "#FF4D4D",
  },
  clearText: {
    marginLeft: 6,
    color: "#fff",
    fontWeight: "bold",
  },
});
