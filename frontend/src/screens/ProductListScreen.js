import React, { useEffect, useState, useCallback } from "react";
import { View, Text, FlatList, Image, TextInput, StyleSheet, Pressable, RefreshControl } from "react-native";
import { API } from "../api/api";

export default function ProductListScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const res = await API.get("/api/products/");
      setProducts(Array.isArray(res.data) ? res.data : (res.data?.results ?? []));
    } catch (e) {
      console.log("products error:", e?.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchProducts();
    setRefreshing(false);
  };

  const filtered = products.filter(p => {
    const name = typeof p?.name === "string" ? p.name : "";
    const query = typeof q === "string" ? q : "";
    return name.toLowerCase().includes(query.toLowerCase());
  });

  const renderItem = ({ item }) => {
    const price = item?.price ?? 0;
    const image = item?.image || null;
    return (
      <Pressable style={styles.card} onPress={() => navigation.navigate("ProductDetail", { slug: item.slug })}>
        {image ? (
          <Image source={{ uri: image }} style={styles.image} resizeMode="cover" />
        ) : (
          <View style={[styles.image, styles.imageFallback]} />
        )}
        <Text style={styles.title} numberOfLines={1}>{item?.name}</Text>
        <Text style={styles.price}>₹ {price}</Text>
      </Pressable>
    );
  };

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <Text style={styles.heading}>Discover</Text>
      <TextInput
        value={q}
        onChangeText={setQ}
        placeholder="Search products..."
        style={styles.search}
        placeholderTextColor="#9a9a9a"
      />

      <FlatList
        data={filtered}
        numColumns={2}
        keyExtractor={(it, idx) => String(it?.id ?? idx)}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 16 }}
        columnWrapperStyle={{ gap: 12 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={!loading && (
          <View style={{ padding: 24, alignItems: "center" }}>
            <Text>No products found</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  heading: { fontSize: 22, fontWeight: "800", marginBottom: 10 },
  search: {
    height: 44, borderWidth: 1, borderColor: "#eee", borderRadius: 12,
    paddingHorizontal: 12, backgroundColor: "#fafafa", marginBottom: 10
  },
  card: {
    flex: 1, backgroundColor: "#fff", borderRadius: 14, overflow: "hidden",
    borderWidth: 1, borderColor: "#eee", marginBottom: 12
  },
  image: { width: "100%", height: 130, backgroundColor: "#f3f3f3" },
  imageFallback: { alignItems: "center", justifyContent: "center" },
  title: { fontWeight: "700", fontSize: 14, marginTop: 8, marginHorizontal: 10 },
  price: { color: "#6A4E23", fontWeight: "700", margin: 10 },
});
