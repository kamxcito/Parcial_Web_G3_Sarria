// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDZZWCmB6-UEn4ySNKavKKKpLa-7lOX5IY",
  authDomain: "proyectowebfinal-71666.firebaseapp.com",
  projectId: "proyectowebfinal-71666",
  storageBucket: "proyectowebfinal-71666.firebasestorage.app",
  messagingSenderId: "261987995717",
  appId: "1:261987995717:web:868ef0d7d720051afc932c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

