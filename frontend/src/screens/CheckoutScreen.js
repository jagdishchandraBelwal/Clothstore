import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, Pressable, ActivityIndicator } from "react-native";
import { API } from "../api/api";

export default function CheckoutScreen({ navigation }) {
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const pay = async () => {
    try {
      setLoading(true);
      setMsg("");
      const res = await API.post("/api/checkout/", { address });
      // Expecting something like { order_id: 123 } or { detail: ... }
      const orderId = res?.data?.order_id ?? res?.data?.id ?? "N/A";
      setMsg(`Order placed! ID: ${orderId}`);
    } catch (e) {
      setMsg("Checkout failed");
      console.log("checkout error:", e?.response?.data || e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <Text style={styles.heading}>Shipping</Text>
      <TextInput
        value={address}
        onChangeText={setAddress}
        placeholder="Address"
        placeholderTextColor="#9a9a9a"
        multiline
        style={styles.input}
      />

      {msg ? <Text style={styles.msg}>{msg}</Text> : null}

      <Pressable style={[styles.btn, loading && { opacity: 0.6 }]} onPress={pay} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Place Order</Text>}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  heading: { fontSize: 18, fontWeight: "900", marginBottom: 10 },
  input: { minHeight: 100, borderWidth: 1, borderColor: "#eee", backgroundColor: "#fafafa", borderRadius: 12, padding: 10 },
  btn: { height: 50, borderRadius: 12, backgroundColor: "#D4A373", alignItems: "center", justifyContent: "center", marginTop: 14 },
  btnText: { color: "#fff", fontWeight: "800" },
  msg: { marginTop: 10 },
});
