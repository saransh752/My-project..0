// src/lib/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCGR01ay4sMuGnpweozJmwb5_5cnv5o",
  authDomain: "tickify-b6549.firebaseapp.com",
  projectId: "tickify-b6549",
  storageBucket: "tickify-b6549.appspot.com",
  messagingSenderId: "40208045925",
  appId: "1:40208045925:web:0a4976d35c5809eb08b0",
  measurementId: "G-EGR4D9KYCX",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
