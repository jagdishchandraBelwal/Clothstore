import React, { useContext, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, FlatList } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AuthContext } from "../context/AuthContext";

export default function MenuScreen({ navigation }) {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState("Global");

  const menuTabs = ["Global", "Personal"];

  const menuItems = {
    Global: [
      { id: 1, name: "🌍 Explore Trends" },
      { id: 2, name: "🛍️ Marketplace" },
      { id: 3, name: "👫 Community Feed" },
    ],
    Personal: [
      { id: 4, name: "👕 My Wardrobe", screen: "Wardrobe" },
      { id: 5, name: "⭐ Favorites" },
      { id: 6, name: "📦 Orders" },
      { id: 7, name: "⚙️ Settings" },
    ],
  };

  const data = menuItems[activeTab];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Menu</Text>
        <View style={{ width: 30 }} /> 
      </View>

      {/* Profile */}
      <View style={styles.profileCard}>
        <Image
          source={{ uri: "https://via.placeholder.com/100x100.png?text=User" }}
          style={styles.avatar}
        />
        <Text style={styles.username}>{user?.username || "Guest"}</Text>
        <Text style={styles.role}>{user?.is_staff ? "Admin" : "Customer"}</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        {menuTabs.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.activeText]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Tab Items */}
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => item.screen && navigation.navigate(item.screen)}
          >
            <Text style={styles.menuText}>{item.name}</Text>
            <Ionicons name="chevron-forward" size={18} color="#999" />
          </TouchableOpacity>
        )}
        contentContainerStyle={{ paddingBottom: 30 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fefefe" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    // justifyContent: "space-between",
    paddingVertical: 14,
    paddingHorizontal: 16,
    // borderBottomWidth: 1,
    // borderBottomColor: "#eee",
    backgroundColor: "#fff",
    top:20
  },
  backBtn: {
    width: 30,
    height: 30,
    justifyContent: "center",
    alignItems: "left",

  },
  headerTitle: { fontSize: 18, fontWeight: "700", color: "#333" },

  profileCard: {
    alignItems: "center",
    margin: 16,
    padding: 20,
    backgroundColor: "#fff7f1",
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  avatar: { width: 80, height: 80, borderRadius: 40, marginBottom: 10 },
  username: { fontSize: 20, fontWeight: "600", color: "#222" },
  role: { fontSize: 14, color: "#888", marginTop: 2 },

  tabs: {
    flexDirection: "row",
    justifyContent: "center",
    backgroundColor: "#f2f2f2",
    borderRadius: 30,
    marginHorizontal: 50,
    marginVertical: 14,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 20,
    alignItems: "center",
  },
  activeTab: { backgroundColor: "#D4A373" },
  tabText: { fontSize: 14, color: "#555", fontWeight: "500" },
  activeText: { color: "#fff" },

  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    backgroundColor: "#fff",
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  menuText: { fontSize: 16, color: "#333", fontWeight: "500" },
});
