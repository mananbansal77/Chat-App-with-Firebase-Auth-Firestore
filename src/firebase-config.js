// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "@firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCP71DxTJTUAM7AJ-_oV2piEGDRTE9gU60",
  authDomain: "chatt-app-33f1f.firebaseapp.com",
  projectId: "chatt-app-33f1f",
  storageBucket: "chatt-app-33f1f.firebasestorage.app",
  messagingSenderId: "206770249398",
  appId: "1:206770249398:web:f78233a4a4307f1531d017",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
