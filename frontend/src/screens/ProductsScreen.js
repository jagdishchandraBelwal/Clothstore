// frontend/src/screens/ProductsScreen.js
import React, { useCallback, useEffect, useState } from "react";
import { View, FlatList, RefreshControl, Image, Text, StyleSheet, Pressable } from "react-native";
import { API } from "../api/api";

export default function ProductsScreen({ navigation }) {
  const [items, setItems] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const fetchProducts = async () => {
    const { data } = await API.get("/api/products/");
    setItems(data);
  };

  useEffect(() => { fetchProducts(); }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchProducts();
    setRefreshing(false);
  }, []);

  const renderItem = ({ item }) => (
    <Pressable style={styles.card} onPress={() => navigation.navigate("ProductDetail", { slug: item.slug })}>
      <Image source={{ uri: item.cover_image }} style={styles.image} />
      <Text numberOfLines={1} style={styles.name}>{item.name}</Text>
      <Text style={styles.price}>₹{Number(item.price).toFixed(2)}</Text>
    </Pressable>
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#FFF7F1", padding: 12 }}>
      <FlatList
        data={items}
        keyExtractor={(it) => String(it.id)}
        numColumns={2}
        columnWrapperStyle={{ gap: 12 }}
        contentContainerStyle={{ gap: 12, paddingBottom: 20 }}
        renderItem={renderItem}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={<Text style={{ textAlign: "center", marginTop: 40, color: "#888" }}>No products yet.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 10,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  image: { width: "100%", height: 140, borderRadius: 10, backgroundColor: "#eee", marginBottom: 8 },
  name: { fontWeight: "700", color: "#222" },
  price: { color: "#6A4E23", marginTop: 4, fontWeight: "700" },
});
