import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Dashboard Button */}
      <TouchableOpacity
        style={styles.dashboardButton}
        onPress={() => navigation.navigate("Dashboard")}
      >
        <Text style={styles.dashboardText}>⋯</Text>
      </TouchableOpacity>

      {/* Main Content */}
      <Text style={styles.title}>Welcome to ZeroRUSH 🚗</Text>
      <Text style={styles.subtitle}>
        Traffic Spacing & Parking Space Detection System
      </Text>

      <View style={styles.row}>
        {/* Traffic Analysis Column */}
        <TouchableOpacity
          style={styles.card}
          onPress={() => alert("Traffic Analysis Page")}
        >
          <Text style={styles.cardTitle}>Traffic Analysis</Text>
          <Text style={styles.cardDesc}>
            Monitor real-time traffic congestion & spacing.
          </Text>
        </TouchableOpacity>

        {/* Parking Availability Column */}
        <TouchableOpacity
          style={styles.card}
          onPress={() => alert("Parking Availability Page")}
        >
          <Text style={styles.cardTitle}>Parking Availability</Text>
          <Text style={styles.cardDesc}>
            Check available parking spots instantly.
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f4",
    padding: 20,
    paddingTop: 50,
  },
  dashboardButton: {
    position: "absolute",
    top: 40,
    right: 20,
    backgroundColor: "#ddd",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  dashboardText: {
    fontSize: 20,
    fontWeight: "bold",
  },
  title: {
    top: 35,
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
    color: "#333",
  },
  subtitle: {
    top: 35,
    fontSize: 16,
    textAlign: "center",
    marginBottom: 30,
    color: "#555",
  },
  row: {
    flexDirection: "column", // stack vertically
    alignItems: "center", // center horizontally
    justifyContent: "center", // center vertically within available space
    flex: 1, // take remaining space below title/subtitle
    marginTop: 50, // spacing from title
    gap: 15,
  },
  card: {
    width: "80%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    marginBottom: 15,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 6,
    color: "#222",
  },
  cardDesc: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
  },
});
