import React, { useContext } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { AuthContext } from "../context/AuthContext";
import { Ionicons } from "@expo/vector-icons";

export default function ProfileScreen() {
  const { user, signOut, closeAccount } = useContext(AuthContext);
  // console.log(user, "user?.is_staff");
  console.log("User from context:", user);


  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: () => signOut() },
    ]);
  };

  const handleCloseAccount = async () => {
    Alert.alert(
      "Close Account",
      "This will permanently delete your account. Are you sure?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Yes, Delete",
          style: "destructive",
          onPress: async () => {
            const res = await closeAccount();
            if (!res.ok) Alert.alert("Error", res.error);
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Ionicons name="person-circle-outline" size={100} color="#D4A373" />
      <Text style={styles.username}>{user?.username}</Text>
      <Text style={styles.role}>{user?.is_staff ? "Admin" : "Customer"}</Text>

      <TouchableOpacity style={styles.btn} onPress={handleLogout}>
        <Text style={styles.btnText}>Logout</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.btn, styles.danger]}
        onPress={handleCloseAccount}
      >
        <Text style={styles.btnText}>Close Account</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF7F1",
  },
  username: { fontSize: 22, fontWeight: "700", marginTop: 12, color: "#333" },
  role: { fontSize: 14, color: "#777", marginBottom: 20 },
  btn: {
    width: "80%",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginVertical: 8,
    backgroundColor: "#D4A373",
  },
  danger: { backgroundColor: "#B00020" },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
