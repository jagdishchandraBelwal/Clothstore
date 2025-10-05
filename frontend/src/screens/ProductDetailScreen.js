// src/screens/ProductDetailScreen.js
import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, Alert } from "react-native";

export default function ProductDetailScreen({ route }) {
  const { product } = route.params;

  const handleAddToCart = () => {
    Alert.alert("Added to Cart", `${product.product_name} has been added.`);
    // TODO: Integrate with cart API/context
  };

  const handleBuyNow = () => {
    Alert.alert("Purchase Initiated", `Buying ${product.product_name}...`);
    // TODO: Go to checkout flow
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <Text style={styles.name}>{product.product_name}</Text>
      <Text style={styles.brand}>{product.brand}</Text>
      <Text style={styles.price}>₹{product.price}</Text>
      <Text style={styles.detail}>Condition: {product.condition}</Text>
      <Text style={styles.desc}>{product.description}</Text>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.cartBtn} onPress={handleAddToCart}>
          <Text style={styles.btnText}>Add to Cart</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buyBtn} onPress={handleBuyNow}>
          <Text style={styles.btnText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  image: { width: "100%", height: 250, borderRadius: 10, marginBottom: 20 },
  name: { fontSize: 20, fontWeight: "700", color: "#333" },
  brand: { fontSize: 14, color: "#777", marginVertical: 4 },
  price: { fontSize: 18, fontWeight: "bold", color: "#D17B22", marginVertical: 6 },
  detail: { fontSize: 14, color: "#555" },
  desc: { fontSize: 13, color: "#444", marginTop: 10, lineHeight: 20 },

  actions: { flexDirection: "row", marginTop: 20, justifyContent: "space-between" },
  cartBtn: {
    flex: 1,
    marginRight: 8,
    backgroundColor: "#888",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buyBtn: {
    flex: 1,
    marginLeft: 8,
    backgroundColor: "#D17B22",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  btnText: { color: "#fff", fontWeight: "600" },
});
