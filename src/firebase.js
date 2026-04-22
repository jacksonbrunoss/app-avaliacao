// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCJNFAhLgv3LS09TDy8Fq4uJni7OZ_bXZc",
  authDomain: "sistema-prova-a7d09.firebaseapp.com",
  projectId: "sistema-prova-a7d09",
  storageBucket: "sistema-prova-a7d09.firebasestorage.app",
  messagingSenderId: "187630500766",
  appId: "1:187630500766:web:7af4a0f7a079e88e57b48f",
  measurementId: "G-K6DC9BD0GF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const db = getFirestore(app);