import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDh4NFNzVBqblSg3mUbIzfavCVJtHH7wJg",
  authDomain: "fir-session-3b3a6.firebaseapp.com",
  projectId: "fir-session-3b3a6",
  storageBucket: "fir-session-3b3a6.firebasestorage.app",
  messagingSenderId: "984762069624",
  appId: "1:984762069624:web:447106aee9a8f8e1ce738d",
  measurementId: "G-1QYSBMPHZS",
  databaseURL:"https://fir-session-3b3a6-default-rtdb.firebaseio.com"
};

const app = initializeApp(firebaseConfig);

export const rtdb = getDatabase(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const provider = new GoogleAuthProvider();
