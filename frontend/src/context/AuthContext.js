// import React, { createContext, useState, useEffect } from "react";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { API } from "../api/api";
// export const AuthContext = createContext(null);

// export default function AuthProvider({ children }) {
//   const [user, setUser] = useState(null);
//   async function signIn({ username, password }) {
//     const { data } = await API.post("/api/auth/login/", { username, password });
//     await AsyncStorage.setItem("access", data.access);
//     await AsyncStorage.setItem("refresh", data.refresh);
//     setUser({ username });
//   }
//   async function signUp({ username, email, password }) {
//     await API.post("/api/auth/register/", { username, email, password });
//     await signIn({ username, password });
//   }
//   async function signOut() { await AsyncStorage.multiRemove(["access","refresh"]); setUser(null); }
//   useEffect(() => { (async () => { const t = await AsyncStorage.getItem("access"); if (t) setUser({ username:"me" }); })(); }, []);
//   return <AuthContext.Provider value={{ user, signIn, signUp, signOut }}>{children}</AuthContext.Provider>;
// }


// src/context/AuthContext.js
// import React, { createContext, useEffect, useState } from "react";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import jwtDecode from "jwt-decode";
// import { API } from "../api/api";

// export const AuthContext = createContext();

// export default function AuthProvider({ children }) {
//   const [user, setUser] = useState(null);

//   const signIn = async ({ username, password }) => {
//     try {
//       const res = await API.post("/api/auth/login/", { username, password });
//       // Expecting { access, refresh }
//       const { access, refresh } = res.data || {};
//       if (!access || !refresh) {
//         return { ok: false, error: "No tokens in response" };
//       }

//       await AsyncStorage.setItem("access", access);
//       await AsyncStorage.setItem("refresh", refresh);

//       // Decode safely
//       let decoded = {};
//       try {
//         decoded = jwtDecode(access);
//       } catch (e) {
//         // Still set a minimal user so app can continue
//         setUser({ username, is_staff: false });
//         return { ok: true };
//       }

//       setUser({
//         username: decoded.username ?? username,
//         is_staff: !!decoded.is_staff,
//       });

//       return { ok: true };
//     } catch (e) {
//       // Log the exact error to help debug
//       console.log("signIn error:", e?.response?.status, e?.response?.data || e.message);
//       return { ok: false, error: "Invalid credentials" };
//     }
//   };

//   const signUp = async ({ username, email, password }) => {
//     await API.post("/api/auth/register/", { username, email, password });
//     return signIn({ username, password });
//   };

//   const signOut = async () => {
//     await AsyncStorage.multiRemove(["access", "refresh"]);
//     setUser(null);
//   };

//   useEffect(() => {
//     (async () => {
//       const token = await AsyncStorage.getItem("access");
//       if (token) {
//         try {
//           const d = jwtDecode(token);
//           setUser({ username: d.username, is_staff: !!d.is_staff });
//         } catch {
//           await AsyncStorage.multiRemove(["access", "refresh"]);
//         }
//       }
//     })();
//   }, []);

//   return (
//     <AuthContext.Provider value={{ user, signIn, signUp, signOut }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

import React, { createContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { jwtDecode } from "jwt-decode";

import { API } from "../api/api";
// import { API, authHeader } from "../api/api";


export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);



  

  const signIn = async ({ username, password }) => {
    try {
      // clear old tokens first
      await AsyncStorage.multiRemove(["access", "refresh"]);
  
      const res = await API.post("/api/auth/login/", { username, password });
      const { access, refresh } = res.data || {};
  
      if (!access || !refresh) {
        return { ok: false, error: "No tokens in response" };
      }
  
      // store new tokens
      await AsyncStorage.setItem("access", access);
      await AsyncStorage.setItem("refresh", refresh);
  
      let decoded = jwtDecode(access);
      console.log("Decoded fresh token:", decoded);
  
      setUser({
        username: decoded.username ?? username,
        email: decoded.email ?? null,
        is_staff: !!decoded.is_staff,
      });
  
      return { ok: true };
    } catch (e) {
      console.log("signIn error:", e?.response?.status, e?.response?.data || e.message);
      return { ok: false, error: "Invalid credentials" };
    }
  };
  


  const signUp = async ({ username, email, password }) => {
    await API.post("/api/auth/register/", { username, email, password });
    return signIn({ username, password });
  };

  const signOut = async () => {
    await AsyncStorage.multiRemove(["access", "refresh"]);
    setUser(null);
  };

  const closeAccount = async () => {
    try {
      await API.delete("/api/auth/close-account/");
      await signOut();
      return { ok: true };
    } catch (e) {
      console.log("closeAccount error:", e?.response?.data || e.message);
      return { ok: false, error: "Failed to close account" };
    }
  };
  

  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem("access");
      if (token) {
        try {
          const d = jwtDecode(token);
          setUser({
            username: d.username,
            email: d.email ?? null,
            is_staff: !!d.is_staff,
          });
        } catch {
          await AsyncStorage.multiRemove(["access", "refresh"]);
        }
      }
    })();
  }, []);

  const addProduct = async ({ name, price, description, image }) => {
    try {
      const formData = new FormData();
      formData.append("product_name", name);
      formData.append("price", price);
      formData.append("description", description);
  
      if (image) {
        formData.append("image", {
          uri: image.uri,
          type: image.type || "image/jpeg",
          name: image.fileName || "upload.jpg",
        });
      }
  
      const res = await API.post("/api/products/add/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
  
      return { ok: true, data: res.data };
    } catch (e) {
      console.log("Add product error:", e?.response?.data || e.message);
      console.log("Add product error:-----", e?.response || e.message);

      return { ok: false, error: "Failed to add product" };
    }
  };
  
  
  

  return (
    <AuthContext.Provider value={{ user, signIn, signUp, signOut, closeAccount ,addProduct}}>
      {children}
    </AuthContext.Provider>
  );
}
