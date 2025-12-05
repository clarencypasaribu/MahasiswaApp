// storage.js
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MMKV } from "react-native-mmkv";

const isJSIAvailable =
  typeof global !== "undefined" &&
  global !== null &&
  typeof global.nativeCallSyncHook === "function" &&
  typeof global.__turboModuleProxy === "function";

let mmkvStorage;

if (isJSIAvailable) {
  try {
    mmkvStorage = new MMKV();
  } catch (error) {
    console.warn("[storage] MMKV gagal diinisialisasi, fallback ke AsyncStorage.", error);
  }
} else {
  console.info("[storage] JSI tidak aktif (mis. Remote Debugging). AsyncStorage dipakai.");
}

const hasMMKV = Boolean(mmkvStorage);

export const setLoginData = async (user) => {
  const json = JSON.stringify(user);

  if (hasMMKV) {
    mmkvStorage.set("user", json);
    return;
  }

  await AsyncStorage.setItem("user", json);
};

export const getLoginData = async () => {
  try {
    const json = hasMMKV
      ? mmkvStorage.getString("user")
      : await AsyncStorage.getItem("user");

    if (!json) return null;
    return JSON.parse(json);
  } catch (error) {
    console.warn("[storage] Gagal baca login data. Reset.", error);
    if (hasMMKV) {
      mmkvStorage.delete("user");
    } else {
      await AsyncStorage.removeItem("user");
    }
    return null;
  }
};

export const clearLoginData = async () => {
  if (hasMMKV) {
    mmkvStorage.delete("user");
  } else {
    await AsyncStorage.removeItem("user");
  }
};
