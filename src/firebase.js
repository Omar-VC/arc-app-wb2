import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAwryQICs34Sdgy-58c1ZlvpWKHuTQ6Aeg",
  authDomain: "arc-app-wb2.firebaseapp.com",
  projectId: "arc-app-wb2",
  storageBucket: "arc-app-wb2.firebasestorage.app",
  messagingSenderId: "597557201178",
  appId: "1:597557201178:web:a68bbb6e6123dc55a804a3"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
