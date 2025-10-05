import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { getMyProducts } from "../api/api";

export default function WardrobeScreen() {
  const [items, setItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Jackets", "Shoes", "T-Shirts"];

  useEffect(() => {
    loadWardrobe();
  }, []);

  const loadWardrobe = async () => {
    const res = await getMyProducts();
    console.log("res======================,",res);
    
    if (res.ok) {
      setItems(res.data);
    } else {
      console.log("❌ Error loading wardrobe:", res.error);
    }
  };

  const filteredItems =
    selectedCategory === "All"
      ? items
      : items.filter((i) => i.category === selectedCategory);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
   <Image
  source={{
    uri: item.image
      ? item.image
      : "https://via.placeholder.com/200x220.png?text=No+Image",
  }}
  style={styles.image}
/>


      <Text style={styles.product}>{item.name}</Text>
      <Text style={styles.meta}>₹{item.price}</Text>
      <Text style={styles.meta}>{item.description}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👗 My Wardrobe</Text>

      {/* Category Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterRow}
      >
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.filterBtn,
              selectedCategory === cat && styles.activeFilter,
            ]}
            onPress={() => setSelectedCategory(cat)}
          >
            <Text
              style={[
                styles.filterText,
                selectedCategory === cat && styles.activeFilterText,
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Product Grid */}
      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 14, color: "#333" },
  filterRow: { marginBottom: 12 },
  filterBtn: {
    height: 34,
    paddingHorizontal: 14,
    borderRadius: 17,
    backgroundColor: "#f1f1f1",
    marginRight: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  filterText: { fontSize: 14, color: "#555" },
  activeFilter: { backgroundColor: "#D4A373" },
  activeFilterText: { color: "#fff", fontWeight: "600" },
  card: {
    backgroundColor: "#f9f9f9",
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
    flex: 1,
    marginHorizontal: 4,
    elevation: 2,
  },
  image: { width: "100%", height: 150, borderRadius: 10, marginBottom: 8 },
  product: { fontSize: 15, fontWeight: "600", color: "#222" },
  meta: { fontSize: 12, color: "#777", marginTop: 2 },
});
