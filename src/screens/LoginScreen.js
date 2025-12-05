import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { auth } from "../../firebaseConfig";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import { setLoginData } from "../../storage";

const LoginScreen = ({ setUser }) => {
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await signInWithEmailAndPassword(auth, email, password);
      const user = { uid: res.user.uid, email: res.user.email };

      await setLoginData(user);
      setUser(user);
    } catch (e) {
      let message = "Terjadi kesalahan saat login.";
      if (e?.code === "auth/wrong-password" || e?.code === "auth/invalid-credential") {
        message = "Email atau password salah.";
      } else if (e?.code === "auth/user-not-found") {
        message = "Akun tidak ditemukan. Silakan daftar terlebih dahulu.";
      } else if (e?.code === "auth/too-many-requests") {
        message = "Terlalu banyak percobaan gagal. Coba lagi nanti.";
      } else if (e?.message) {
        message = e.message;
      }
      Alert.alert("Login gagal", message);
    }
  };

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      Alert.alert("Register gagal", "Konfirmasi password tidak cocok.");
      return;
    }

    try {
      const res = await createUserWithEmailAndPassword(auth, email, password);
      const user = { uid: res.user.uid, email: res.user.email };

      await setLoginData(user);
      setUser(user);
    } catch (e) {
      Alert.alert("Error Register", e.message);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.container}
      >
        <View style={styles.card}>
          <Text style={styles.heading}>
            {mode === "login" ? "Login here" : "Create Account"}
          </Text>
          <Text style={styles.subheading}>
            {mode === "login"
              ? "Welcome back you've been missed!"
              : "Create an account so you can explore the app"}
          </Text>

          <View style={styles.tabs}>
            <TouchableOpacity
              style={[styles.tab, mode === "login" && styles.tabActive]}
              onPress={() => setMode("login")}
            >
              <Text style={[styles.tabText, mode === "login" && styles.tabTextActive]}>
                Sign in
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, mode === "register" && styles.tabActive]}
              onPress={() => setMode("register")}
            >
              <Text style={[styles.tabText, mode === "register" && styles.tabTextActive]}>
                Sign up
              </Text>
            </TouchableOpacity>
          </View>

          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#8aa4c5"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#8aa4c5"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          {mode === "register" && (
            <TextInput
              style={styles.input}
              placeholder="Confirm Password"
              placeholderTextColor="#8aa4c5"
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
          )}

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={mode === "login" ? handleLogin : handleRegister}
          >
            <Text style={styles.primaryText}>
              {mode === "login" ? "Sign in" : "Sign up"}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f5f7fb" },
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },
  heading: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1f4ba8",
    textAlign: "center",
  },
  subheading: {
    fontSize: 14,
    color: "#5b6c8c",
    textAlign: "center",
    marginTop: 6,
    marginBottom: 18,
  },
  tabs: {
    flexDirection: "row",
    backgroundColor: "#e7edfa",
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 10,
    borderRadius: 10,
  },
  tabActive: {
    backgroundColor: "#fff",
    shadowColor: "#1f4ba8",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 3,
  },
  tabText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#5b6c8c",
  },
  tabTextActive: {
    color: "#1f4ba8",
  },
  input: {
    borderWidth: 1,
    borderColor: "#c8d5f3",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: "#f3f6fd",
    color: "#1a2a4a",
  },
  primaryButton: {
    backgroundColor: "#1f4ba8",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 4,
  },
  primaryText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
