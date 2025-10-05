import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, Pressable } from "react-native";
import { API } from "../api/api";

export default function AdminScreen() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [slug, setSlug] = useState("");
  const [desc, setDesc] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async () => {
    setMsg("");
    try {
      // Adjust to your backend create endpoint if different (you may need admin-only endpoint)
      const res = await API.post("/api/products/", {
        name,
        price: Number(price) || 0,
        slug,
        description: desc,
      });
      setMsg("Product created!");
      setName(""); setPrice(""); setSlug(""); setDesc("");
    } catch (e) {
      console.log("admin create error:", e?.response?.data || e.message);
      setMsg("Failed to create product (check permissions)");
    }
  };

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <Text style={styles.heading}>Add Product</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Name" placeholderTextColor="#9a9a9a" />
      <TextInput style={styles.input} value={price} onChangeText={setPrice} placeholder="Price" keyboardType="numeric" placeholderTextColor="#9a9a9a" />
      <TextInput style={styles.input} value={slug} onChangeText={setSlug} placeholder="Slug" placeholderTextColor="#9a9a9a" />
      <TextInput
        style={[styles.input, { height: 100 }]}
        value={desc}
        onChangeText={setDesc}
        placeholder="Description"
        multiline
        placeholderTextColor="#9a9a9a"
      />
      {msg ? <Text style={{ marginBottom: 8 }}>{msg}</Text> : null}
      <Pressable style={styles.btn} onPress={submit}>
        <Text style={styles.btnText}>Create</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  heading: { fontSize: 18, fontWeight: "900", marginBottom: 10 },
  input: { height: 48, borderWidth: 1, borderColor: "#eee", borderRadius: 12, paddingHorizontal: 12, backgroundColor: "#fafafa", marginBottom: 10 },
  btn: { height: 48, borderRadius: 12, backgroundColor: "#6A4E23", alignItems: "center", justifyContent: "center", marginTop: 6 },
  btnText: { color: "#fff", fontWeight: "800" },
});
