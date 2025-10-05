// import React, { useContext, useState } from "react";
// import { View, TextInput, Button, Text } from "react-native";
// import { AuthContext } from "../context/AuthContext";
// export default function SignInScreen({ navigation }) {
//   const { signIn } = useContext(AuthContext);
//   const [username, setU] = useState(""); const [password, setP] = useState("");
//   return (
//     <View style={{ padding:16 }}>
//       <Text>Sign In</Text>
//       <TextInput placeholder="Username" value={username} onChangeText={setU}/>
//       <TextInput placeholder="Password" secureTextEntry value={password} onChangeText={setP}/>
//       <Button title="Sign In" onPress={() => signIn({ username, password })}/>
//       <Button title="Create account" onPress={() => navigation.navigate("SignUp")}/>
//     </View>
//   );
// }


// frontend/src/screens/SignInScreen.js

import React, { useContext, useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  Animated,
  Easing,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from "react-native";
import { AuthContext } from "../context/AuthContext";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

export default function SignInScreen({ navigation }) {
  const { signIn } = useContext(AuthContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [secure, setSecure] = useState(true);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  // Animations
  const bgFade = useRef(new Animated.Value(0)).current;
  const cardSlide = useRef(new Animated.Value(30)).current;
  const cardFade = useRef(new Animated.Value(0)).current;
  const btnScale = useRef(new Animated.Value(1)).current;
  const errShake = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Entrance animation: soft fade + card slide
    Animated.sequence([
      Animated.timing(bgFade, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.parallel([
        Animated.timing(cardFade, { toValue: 1, duration: 400, delay: 50, useNativeDriver: true }),
        Animated.timing(cardSlide, {
          toValue: 0,
          duration: 450,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  const shakeError = () => {
    // Shake animation for the card when error occurs
    errShake.setValue(0);
    Animated.sequence([
      Animated.timing(errShake, { toValue: 1, duration: 60, useNativeDriver: true }),
      Animated.timing(errShake, { toValue: -1, duration: 60, useNativeDriver: true }),
      Animated.timing(errShake, { toValue: 1, duration: 60, useNativeDriver: true }),
      Animated.timing(errShake, { toValue: 0, duration: 60, useNativeDriver: true }),
    ]).start();
  };

 // inside SignInScreen
const onSubmit = async () => {
  setErr("");
  if (!username.trim() || !password) {
    setErr("Please enter both username and password.");
    shakeError();
    return;
  }
  setLoading(true);
  const { ok, error } = await signIn({ username: username.trim(), password });
  console.log("ok, error",ok, error);
  
  setLoading(false);
  if (!ok) {
    setErr(error || "Login failed");
    shakeError();
  }
  // if ok, AuthContext sets user → navigator switches automatically
};


  const errTranslateX = errShake.interpolate({
    inputRange: [-1, 0, 1],
    outputRange: [-6, 0, 6],
  });

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#FFF7F1" }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {/* Background header with subtle fade */}
      <Animated.View
        style={[
          styles.hero,
          {
            opacity: bgFade,
            transform: [{ translateY: bgFade.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }],
          },
        ]}
      >
        <View style={styles.heroBadge}>
          <Ionicons name="shirt-outline" size={18} color="#6A4E23" />
          <Text style={styles.heroBadgeText}>ClothStore</Text>
        </View>
        <Text style={styles.heroTitle}>Welcome back 👋</Text>
        <Text style={styles.heroSubtitle}>Sign in to continue your style journey</Text>
      </Animated.View>

      {/* Card */}
      <Animated.View
        style={[
          styles.card,
          {
            opacity: cardFade,
            transform: [{ translateY: cardSlide }, { translateX: errTranslateX }],
          },
        ]}
      >
        {/* Username */}
        <View style={styles.field}>
          <Text style={styles.label}>Username</Text>
          <View style={styles.inputWrap}>
            <MaterialIcons name="person-outline" size={20} color="#7a7a7a" style={{ marginRight: 8 }} />
            <TextInput
              value={username}
              onChangeText={setUsername}
              placeholder="e.g., jaggi"
              placeholderTextColor="#b8b8b8"
              autoCapitalize="none"
              autoCorrect={false}
              style={styles.input}
              returnKeyType="next"
            />
          </View>
        </View>

        {/* Password */}
        <View style={styles.field}>
          <Text style={styles.label}>Password</Text>
          <View style={styles.inputWrap}>
            <MaterialIcons name="lock-outline" size={20} color="#7a7a7a" style={{ marginRight: 8 }} />
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="••••••••"
              placeholderTextColor="#b8b8b8"
              secureTextEntry={secure}
              style={styles.input}
              returnKeyType="done"
              onSubmitEditing={onSubmit}
            />
            <TouchableOpacity onPress={() => setSecure((s) => !s)} hitSlop={8}>
              <Ionicons name={secure ? "eye-off-outline" : "eye-outline"} size={20} color="#7a7a7a" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Error */}
        {err ? (
          <View style={styles.errBox}>
            <Ionicons name="alert-circle-outline" size={18} color="#B00020" />
            <Text style={styles.errText}>{err}</Text>
          </View>
        ) : null}

        {/* Sign in button */}
        <Animated.View style={{ transform: [{ scale: btnScale }] }}>
          <Pressable style={[styles.btn, loading && styles.btnDisabled]} onPress={onSubmit} disabled={loading}>
            {loading ? (
              <Text style={styles.btnText}>Signing in…</Text>
            ) : (
              <View style={styles.btnInner}>
                <Text style={styles.btnText}>Sign In</Text>
                <Ionicons name="arrow-forward" size={18} color="#fff" />
              </View>
            )}
          </Pressable>
        </Animated.View>

        {/* Divider */}
        <View style={styles.dividerRow}>
          <View style={styles.divider} />
          <Text style={styles.dividerText}>or</Text>
          <View style={styles.divider} />
        </View>

        {/* Create account */}
        <Pressable style={styles.secondaryBtn} onPress={() => navigation.navigate("SignUp")}>
          <Text style={styles.secondaryText}>Create an account</Text>
        </Pressable>
      </Animated.View>

      {/* Footer tip */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Tip: Use the same account on all your devices.</Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingTop: 64,
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  heroBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#F6E8DA",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  heroBadgeText: {
    fontWeight: "600",
    color: "#6A4E23",
  },
  heroTitle: {
    marginTop: 16,
    fontSize: 28,
    fontWeight: "800",
    color: "#1f1f1f",
  },
  heroSubtitle: {
    marginTop: 6,
    fontSize: 14,
    color: "#6b6b6b",
  },

  card: {
    marginHorizontal: 16,
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },

  field: { marginBottom: 14 },
  label: { fontSize: 12, fontWeight: "600", color: "#4b4b4b", marginBottom: 6 },
  inputWrap: {
    height: 48,
    borderRadius: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#ececec",
    backgroundColor: "#fafafa",
    flexDirection: "row",
    alignItems: "center",
  },
  input: { flex: 1, fontSize: 15, color: "#1e1e1e" },

  errBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#FFEDEE",
    borderColor: "#F8C9CE",
    borderWidth: 1,
    padding: 10,
    borderRadius: 12,
    marginBottom: 10,
  },
  errText: { color: "#B00020" },

  btn: {
    height: 50,
    borderRadius: 14,
    backgroundColor: "#D4A373",
    alignItems: "center",
    justifyContent: "center",
  },
  btnDisabled: { opacity: 0.6 },
  btnInner: { flexDirection: "row", alignItems: "center", gap: 8 },
  btnText: { color: "#fff", fontWeight: "700", fontSize: 16 },

  dividerRow: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 16, marginBottom: 8 },
  divider: { flex: 1, height: 1, backgroundColor: "#eee" },
  dividerText: { color: "#888" },

  secondaryBtn: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e9e9e9",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  secondaryText: { fontWeight: "600", color: "#3a3a3a" },

  footer: { paddingHorizontal: 20, paddingVertical: 14, alignItems: "center" },
  footerText: { color: "#8a8a8a", fontSize: 12 },
});
