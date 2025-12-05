import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  Alert,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";
import { db, auth } from "../../firebaseConfig";
import {
  collection,
  addDoc,
  query,
  onSnapshot,
  orderBy,
} from "firebase/firestore";
import { clearLoginData } from "../../storage";
import { signOut } from "firebase/auth";

const HomeScreen = ({ user, setUser }) => {
  const [nim, setNim] = useState("");
  const [nama, setNama] = useState("");
  const [jurusan, setJurusan] = useState("");
  const [angkatan, setAngkatan] = useState("");

  const [list, setList] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "mahasiswa"), orderBy("nama", "asc"));

    const unsub = onSnapshot(q, (snapshot) => {
      const data = [];
      snapshot.forEach((doc) => data.push({ id: doc.id, ...doc.data() }));
      setList(data);
    });

    return () => unsub();
  }, []);

  const addMahasiswa = async () => {
    if (!nim || !nama || !jurusan || !angkatan) {
      Alert.alert("Error", "Semua field wajib diisi");
      return;
    }

    const parsedAngkatan = parseInt(angkatan, 10);
    if (Number.isNaN(parsedAngkatan)) {
      Alert.alert("Error", "Angkatan harus berupa angka");
      return;
    }

    try {
      await addDoc(collection(db, "mahasiswa"), {
        nim,
        nama,
        jurusan,
        angkatan: parsedAngkatan,
      });

      setNim("");
      setNama("");
      setJurusan("");
      setAngkatan("");
    } catch (error) {
      Alert.alert("Error", error.message || "Gagal menyimpan data");
    }
  };

  const logout = async () => {
    await signOut(auth);
    await clearLoginData();
    setUser(null);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greet}>Halo,</Text>
            <Text style={styles.userMail}>{user.email}</Text>
          </View>
          <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>Tambah Mahasiswa</Text>

          <TextInput style={styles.input} placeholder="NIM" value={nim} onChangeText={setNim} />
          <TextInput style={styles.input} placeholder="Nama" value={nama} onChangeText={setNama} />
          <TextInput style={styles.input} placeholder="Jurusan" value={jurusan} onChangeText={setJurusan} />
          <TextInput
            style={styles.input}
            placeholder="Angkatan"
            keyboardType="numeric"
            value={angkatan}
            onChangeText={setAngkatan}
          />

          <TouchableOpacity style={styles.primaryButton} onPress={addMahasiswa}>
            <Text style={styles.primaryText}>Simpan</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>Daftar Mahasiswa</Text>
          <FlatList
            contentContainerStyle={{ paddingTop: 8 }}
            data={list}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.item}>
                <Text style={styles.nama}>{item.nama}</Text>
                <Text style={styles.meta}>NIM: {item.nim}</Text>
                <Text style={styles.meta}>Jurusan: {item.jurusan}</Text>
                <Text style={styles.meta}>Angkatan: {item.angkatan}</Text>
              </View>
            )}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f5f7fb" },
  container: { flex: 1, padding: 20, gap: 16 },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  greet: { fontSize: 16, color: "#5b6c8c" },
  userMail: { fontSize: 18, fontWeight: "700", color: "#1f4ba8" },
  logoutBtn: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    backgroundColor: "#e7edfa",
    borderRadius: 12,
  },
  logoutText: { color: "#1f4ba8", fontWeight: "600" },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  title: { fontSize: 18, fontWeight: "700", color: "#1f4ba8", marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: "#c8d5f3",
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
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
  primaryText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  item: {
    backgroundColor: "#f3f6fd",
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
  },
  nama: { fontWeight: "700", color: "#1a2a4a", marginBottom: 2 },
  meta: { color: "#4b5c78", fontSize: 13 },
});
