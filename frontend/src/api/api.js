// import axios from "axios";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// // Android emulator: http://10.0.2.2:8000 | iOS simulator: http://127.0.0.1:8000 | Physical device: http://<LAN-IP>:8000
// // export const API = axios.create({ baseURL: "http://10.145.155.31:8000" });
// // export const API = axios.create({ baseURL: "http://0.0.0.0:8002" });
// export const API = axios.create({ baseURL: "http://10.145.155.217:8002" });



// API.interceptors.request.use(async (config) => {
//   const token = await AsyncStorage.getItem("access");
//   if (token) config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });

// src/api/api.js
// src/api/api.js
// import axios from "axios";
// import AsyncStorage from "@react-native-async-storage/async-storage";

// // Pick ONE base URL for your setup:
// const BASE_URL = "http://10.141.165.153:8002";      // phone on LAN
// // const BASE_URL = "http://10.0.2.2:8002";         // Android emulator
// // const BASE_URL = "http://127.0.0.1:8002";        // Expo web

// export const API = axios.create({ baseURL: BASE_URL, timeout: 15000 });

// export async function authHeader() {
//   const token = await AsyncStorage.getItem("access");
//   return token ? { Authorization: `Bearer ${token}` } : {};
// }



import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Pick ONE base URL for your setup
const BASE_URL = "http://10.141.165.248:8002";   // phone on LAN
// const BASE_URL = "http://10.0.2.2:8002";      // Android emulator
// const BASE_URL = "http://127.0.0.1:8002";     // Expo web

export const API = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
});

// Attach token to every request automatically
API.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem("access");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});



import * as FileSystem from "expo-file-system";

export async function addProduct(productData) {
  try {
    const formData = new FormData();

    Object.entries(productData).forEach(([key, value]) => {
      if (key === "imageUri" && value) {
        const fileName = value.split("/").pop();
        const fileType = fileName.split(".").pop();
        formData.append("image", {
          uri: value,
          name: fileName || "upload.jpg",
          type: `image/${fileType || "jpeg"}`,
        });
      } else if (value !== undefined && value !== null) {
        formData.append(key, value.toString());
      }
    });

    const res = await API.post("/api/products/add/", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    console.log("✅ Product added:", res.data);
    return { ok: true, data: res.data };
  } catch (e) {
    console.log("❌ Add product error:", e.message, e.response?.data);
    return { ok: false, error: e.response?.data || e.message };
  }
}



export async function getMyProducts() {
  try {
    const res = await API.get("/api/my-products/");
    return { ok: true, data: res.data };
  } catch (e) {
    console.log("Get products error:", e.message, e.response?.data);
    return { ok: false, error: e.response?.data || e.message };
  }
}

export async function generateDescription({ name, category, condition }) {
  try {
    const res = await API.post("/api/ai/generate-description/", { name, category, condition });
    console.log("res-----------------generateDescription",res);
    
    return { ok: true, data: res.data };
  } catch (e) {
    console.log("AI description error:", e.message, e.response?.data);
    return { ok: false, error: e.response?.data || e.message };
  }
}
