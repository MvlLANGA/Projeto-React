import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCrMw-NxyWSSU-FuA-LycXIM43PAcK2U6s",
  authDomain: "app-firebase-6fe42.firebaseapp.com",
  projectId: "app-firebase-6fe42",
  storageBucket: "app-firebase-6fe42.appspot.com",
  messagingSenderId: "91339437901",
  appId: "1:91339437901:web:c3c1b6b3fbaaf7c6436904"
};

// Inicializa
const app = initializeApp(firebaseConfig);

// Serviços
export const auth = getAuth(app);
export const db = getFirestore(app);