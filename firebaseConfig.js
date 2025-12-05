// firebaseConfig.js
import { initializeApp } from "firebase/app";
import {
  initializeAuth,
  getReactNativePersistence,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyCFbTOr_IOlx5yyvKsiZE308yWyNzIwJi8",
  authDomain: "myapp-17dd2.firebaseapp.com",
  projectId: "myapp-17dd2",
  storageBucket: "myapp-17dd2.appspot.com",
  messagingSenderId: "150816903427",
  appId: "1:150816903427:ios:1fe67379cfa3217509d936",
  measurementId: "G-L9WX1G5GQ3",
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
export const db = getFirestore(app);
