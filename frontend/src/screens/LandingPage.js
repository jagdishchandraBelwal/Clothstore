// src/screens/LandingPage.js
import React, { useState } from "react";
import { SafeAreaView, View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import Header from "../components/Header";
import HomeScreen from "./HomeScreen";
import WardrobeScreen from "./WardrobeScreen";
import CartScreen from "./CartScreen";
import ResaleScreen from "./ResaleScreen";
import ProfileScreen from "./ProfileScreen";

export default function LandingPage({ navigation }) {
  const [active, setActive] = useState("Home");

  const renderContent = () => {
    switch (active) {
      case "Home":
        return <HomeScreen key="home" navigation={navigation} />;
      case "Wardrobe":
        return <WardrobeScreen key="wardrobe" navigation={navigation} />;
      case "Cart":
        return <CartScreen key="cart" navigation={navigation} />;
      case "Resale":
        return <ResaleScreen key="resale" navigation={navigation} />;
      case "Profile":
        return <ProfileScreen key="profile" navigation={navigation} />;
      default:
        return <Text>Unknown</Text>;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <Header navigation={navigation} />

      {/* Body */}
      <View style={styles.body}>{renderContent()}</View>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.tab} onPress={() => setActive("Home")}>
          <Ionicons name="home-outline" size={22} color={active === "Home" ? "#D4A373" : "#888"} />
          <Text style={[styles.tabText, active === "Home" && styles.activeText]}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tab} onPress={() => setActive("Wardrobe")}>
          <Ionicons name="shirt-outline" size={22} color={active === "Wardrobe" ? "#D4A373" : "#888"} />
          <Text style={[styles.tabText, active === "Wardrobe" && styles.activeText]}>Wardrobe</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tab} onPress={() => navigation.navigate("AddProduct")}>
  <Ionicons name="add-circle-outline" size={26} color={active === "AddProduct" ? "#D4A373" : "#888"} />
  <Text style={[styles.tabText, active === "AddProduct" && styles.activeText]}>Add</Text>
</TouchableOpacity>


        <TouchableOpacity style={styles.tab} onPress={() => setActive("Resale")}>
          <Ionicons name="swap-horizontal-outline" size={22} color={active === "Resale" ? "#D4A373" : "#888"} />
          <Text style={[styles.tabText, active === "Resale" && styles.activeText]}>Resale</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tab} onPress={() => setActive("Profile")}>
          <Ionicons name="person-circle-outline" size={22} color={active === "Profile" ? "#D4A373" : "#888"} />
          <Text style={[styles.tabText, active === "Profile" && styles.activeText]}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },
  body: { flex: 1 },
  footer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    backgroundColor: "#fff",
  },
  tab: { alignItems: "center" },
  tabText: { fontSize: 12, color: "#888", marginTop: 4 },
  activeText: { color: "#D4A373", fontWeight: "600" },
});
