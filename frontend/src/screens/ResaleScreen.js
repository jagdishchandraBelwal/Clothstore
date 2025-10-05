// src/screens/ResaleScreen.js
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";

export default function ResaleScreen({ navigation }) {
  const [listings, setListings] = useState([]);

  useEffect(() => {
    loadResale();
  }, []);

  const loadResale = async () => {
    const mock = [
      {
        id: 1,
        product_name: "Red Party Dress",
        brand: "Zara",
        condition: "Like New",
        price: 1200,
        category: "Clothing",
        image: "https://via.placeholder.com/200x200/FF7F7F/fff.png?text=Dress",
        description: "Perfect for parties, elegant design, size M.",
      },
      {
        id: 2,
        product_name: "Running Shoes",
        brand: "Nike",
        condition: "Good",
        price: 800,
        category: "Shoes",
        image: "https://via.placeholder.com/200x200/87CEEB/fff.png?text=Shoes",
        description: "Comfortable shoes for running and workouts. Size 9.",
      },
      {
        id: 3,
        product_name: "Leather Handbag",
        brand: "H&M",
        condition: "Used",
        price: 2500,
        category: "Accessories",
        image: "https://via.placeholder.com/200x200/FFD700/000.png?text=Bag",
        description: "Stylish leather handbag, spacious & durable.",
      },
    ];
    setListings(mock);
  };

  const renderCard = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("ProductDetail", { product: item })}
    >
      <Image source={{ uri: item.image }} style={styles.image} />
      <Text style={styles.product}>{item.product_name}</Text>
      <Text style={styles.price}>₹{item.price}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔄 Resale Marketplace</Text>
      <FlatList
        data={listings}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderCard}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  card: {
    flex: 1,
    margin: 6,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    elevation: 3,
  },
  image: { height: 120, borderRadius: 8, marginBottom: 8 },
  product: { fontSize: 14, fontWeight: "600", color: "#333" },
  price: { fontSize: 14, fontWeight: "bold", color: "#D17B22" },
});
