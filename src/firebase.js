import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCyWdztlS1tJV9FRJ3fCSkwqt3SqnjOLZk",
  authDomain: "rp-comercio.firebaseapp.com",
  projectId: "rp-comercio",
  storageBucket: "rp-comercio.firebasestorage.app",
  messagingSenderId: "252580139399",
  appId: "1:252580139399:web:61dfc62eb5658f94b94322",
  measurementId: "G-KVQSR2E53L"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);