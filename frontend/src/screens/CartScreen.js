import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, Pressable, TextInput } from "react-native";
import { API } from "../api/api";

export default function CartScreen({ navigation }) {
  const [items, setItems] = useState([]);
  const [sub, setSub] = useState(0);
  const [loading, setLoading] = useState(false);

  const calc = (list) => list.reduce((acc, it) => acc + (it.quantity * (it.product?.price ?? 0)), 0);

  const load = async () => {
    try {
      setLoading(true);
      const res = await API.get("/api/cart/");
      const list = res?.data?.items ?? res?.data ?? [];
      setItems(list);
      setSub(calc(list));
    } catch (e) {
      console.log("cart load error:", e?.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const updateQty = async (cartItemId, qty) => {
    try {
      // Adjust to match your CartView PUT/PATCH if available; otherwise re-POST is fine if backend replaces
      await API.post("/api/cart/", { cart_item_id: cartItemId, quantity: qty });
      await load();
    } catch (e) {
      console.log("qty error:", e?.message);
    }
  };

  const removeItem = async (cartItemId) => {
    try {
      await API.delete("/api/cart/", { data: { cart_item_id: cartItemId } });
      await load();
    } catch (e) {
      console.log("remove error:", e?.message);
    }
  };

  const renderItem = ({ item }) => {
    const title = item?.product?.name ?? "Item";
    const price = item?.product?.price ?? 0;
    const qty = String(item?.quantity ?? 1);
    return (
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.price}>₹ {price}</Text>
        </View>
        <TextInput
          value={qty}
          onChangeText={(t) => updateQty(item.id, Number(t) || 1)}
          keyboardType="numeric"
          style={styles.qty}
        />
        <Pressable style={styles.remove} onPress={() => removeItem(item.id)}>
          <Text style={{ color: "#fff" }}>Remove</Text>
        </Pressable>
      </View>
    );
  };

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <FlatList
        data={items}
        keyExtractor={(it, idx) => String(it?.id ?? idx)}
        renderItem={renderItem}
        ListEmptyComponent={!loading && (
          <View style={{ padding: 24, alignItems: "center" }}>
            <Text>Your cart is empty</Text>
          </View>
        )}
      />
      <View style={styles.summary}>
        <Text style={styles.total}>Subtotal: ₹ {sub}</Text>
        <Pressable style={styles.btn} onPress={() => navigation.navigate("Checkout")}>
          <Text style={styles.btnText}>Proceed to Checkout</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row", alignItems: "center", gap: 8, padding: 12,
    borderWidth: 1, borderColor: "#eee", borderRadius: 12, marginBottom: 10, backgroundColor: "#fff"
  },
  title: { fontWeight: "800" },
  price: { color: "#6A4E23", fontWeight: "700", marginTop: 2 },
  qty: { width: 60, height: 40, borderWidth: 1, borderColor: "#eee", borderRadius: 8, textAlign: "center" },
  remove: { backgroundColor: "#B00020", paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  summary: { borderTopWidth: 1, borderColor: "#eee", paddingTop: 12 },
  total: { fontWeight: "900", fontSize: 16, marginBottom: 10 },
  btn: { backgroundColor: "#D4A373", height: 48, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  btnText: { color: "#fff", fontWeight: "800" },
});
