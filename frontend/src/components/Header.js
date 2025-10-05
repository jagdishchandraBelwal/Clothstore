import React from "react";
import { View, TouchableOpacity, StyleSheet, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Header({ navigation }) {
  return (
    <View style={styles.header}>
      {/* Left: Logo + Menu */}
      <View style={styles.left}>
        <Image source={require("../assets/logo.png")} style={styles.logo} />
        <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.navigate("Menu")}>
  <Ionicons name="menu-outline" size={26} color="#333" />
</TouchableOpacity>

      </View>

      {/* Right: Cart + Chat */}
      <View style={styles.right}>
        <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.navigate("Cart")}>
          <Ionicons name="cart-outline" size={24} color="#333" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconBtn}>
          <Ionicons name="chatbubble-ellipses-outline" size={24} color="#333" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    paddingHorizontal: 0,
    // elevation: 3,
    shadowColor: "#000",
    // shadowOpacity: 0.08,
    // shadowRadius: 3,
    // shadowOffset: { width: 0, height: 2 },
    marginTop:30
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    // gap: -40,'
    // paddingL
  },
  logo: {
    width: 110,
    height: 32,
    resizeMode: "contain",
  },
  right: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconBtn: {
    marginHorizontal: 8,
  },
});
