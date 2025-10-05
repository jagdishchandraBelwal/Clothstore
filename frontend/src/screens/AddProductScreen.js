import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  StyleSheet,
  Button
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { addProduct,generateDescription } from "../api/api";

const categories = ["T-Shirts", "Jackets", "Shoes", "Accessories", "Others"];
// const conditions = ["New", "Used - Like New", "Used - Good", "Used - Fair"];
const conditions = [
    { label: "New", value: "new" },
    { label: "Used - Like New", value: "used_like_new" },
    { label: "Used - Good", value: "used_good" },
    { label: "Used - Fair", value: "used_fair" },
  ];
  

const sizes = ["XS", "S", "M", "L", "XL", "Free Size"];

export default function AddProductScreen({navigation}) {
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    brand: "",
    stock: "",
    size: "",
    color: "",
    condition: "New",
  });
  const [image, setImage] = useState(null);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });
    if (!result.canceled) setImage(result.assets[0]);
  };

  const handleChange = (key, value) => setForm({ ...form, [key]: value });

  const handleSubmit = async () => {
    const res = await addProduct({
      ...form,
      imageUri: image?.uri,
    });
    if (res.ok){ 
        alert("✅ Product added successfully!");
navigation.goBack();
    }
    else alert("❌ " + JSON.stringify(res.error));
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>🛍️ Add New Product</Text>

      {/* Image Upload Card */}
      <TouchableOpacity style={styles.imageCard} onPress={pickImage}>
        {image ? (
          <Image source={{ uri: image.uri }} style={styles.preview} />
        ) : (
          <Text style={styles.imageText}>📸 Tap to upload product image</Text>
        )}
      </TouchableOpacity>

      {/* Text Fields */}
      {["name", "brand", "color"].map((key) => (
        <TextInput
          key={key}
          placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
          value={form[key]}
          onChangeText={(t) => handleChange(key, t)}
          style={styles.input}
        />
      ))}

      {/* Numeric Inputs */}
      {["price", "stock"].map((key) => (
        <TextInput
          key={key}
          placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
          value={form[key]}
          onChangeText={(t) => handleChange(key, t)}
          style={styles.input}
          keyboardType="numeric"
        />
      ))}

      {/* Dropdowns */}
      <Text style={styles.label}>Category</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            onPress={() => handleChange("category", cat)}
            style={[
              styles.chip,
              form.category === cat && styles.activeChip,
            ]}
          >
            <Text
              style={[
                styles.chipText,
                form.category === cat && styles.activeChipText,
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Text style={styles.label}>Size</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
        {sizes.map((sz) => (
          <TouchableOpacity
            key={sz}
            onPress={() => handleChange("size", sz)}
            style={[styles.chip, form.size === sz && styles.activeChip]}
          >
            <Text
              style={[
                styles.chipText,
                form.size === sz && styles.activeChipText,
              ]}
            >
              {sz}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Text style={styles.label}>Condition</Text>
<ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
  {conditions.map((c) => (
    <TouchableOpacity
      key={c.value}
      onPress={() => handleChange("condition", c.value)}
      style={[styles.chip, form.condition === c.value && styles.activeChip]}
    >
      <Text
        style={[
          styles.chipText,
          form.condition === c.value && styles.activeChipText,
        ]}
      >
        {c.label}
      </Text>
    </TouchableOpacity>
  ))}
</ScrollView>

      {/* Description */}
      <TextInput
        placeholder="Description"
        value={form.description}
        onChangeText={(t) => handleChange("description", t)}
        multiline
        numberOfLines={4}
        style={[styles.input, styles.textArea]}
      />
<Button
  title="✨ Generate Description with AI"
  onPress={async () => {
    const aiRes = await generateDescription({
      name: form.name,
      category: form.category,
      condition: form.condition,
    });
    if (aiRes.ok) setForm({ ...form, description: aiRes.data.description });
    else alert("AI error: " + JSON.stringify(aiRes.error));
  }}
  color="#7E57C2"
/>

      {/* Submit Button */}
      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>➕ Add Product</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: "#fff", padding: 18 },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    color: "#2b2b2b",
    marginBottom: 20,
  },
  imageCard: {
    borderWidth: 1.2,
    borderColor: "#ddd",
    borderStyle: "dashed",
    borderRadius: 14,
    paddingVertical: 40,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    backgroundColor: "#fafafa",
  },
  imageText: { color: "#777", fontSize: 16 },
  preview: { width: 160, height: 160, borderRadius: 12 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    marginBottom: 12,
    backgroundColor: "#f9f9f9",
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginVertical: 6,
  },
  chipRow: { flexDirection: "row", marginBottom: 12 },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: "#f1f1f1",
    marginRight: 8,
  },
  chipText: { color: "#555" },
  activeChip: { backgroundColor: "#007AFF" },
  activeChipText: { color: "#fff", fontWeight: "600" },
  button: {
    backgroundColor: "#007AFF",
    borderRadius: 12,
    paddingVertical: 14,
    marginTop: 16,
  },
  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
    textAlign: "center",
  },
});
