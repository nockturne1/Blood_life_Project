import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC2pdMGLN7B5VqY9xLbCxk7-UsHX0HzO9c",
  authDomain: "blood-bank-app-447a7.firebaseapp.com",
  projectId: "blood-bank-app-447a7",
  storageBucket: "blood-bank-app-447a7.firebasestorage.app",
  messagingSenderId: "242427063015",
  appId: "1:242427063015:web:2a8c470514b808a6ec5042",
  measurementId: "G-CCKZP7YGYL"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);