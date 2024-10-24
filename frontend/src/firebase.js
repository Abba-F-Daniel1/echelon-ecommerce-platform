// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAXdQeNWQvYQyczdM6BR7yKBWrzkQsgWYA",
  authDomain: "echelon-2ab22.firebaseapp.com",
  projectId: "echelon-2ab22",
  storageBucket: "echelon-2ab22.appspot.com",
  messagingSenderId: "189201641262",
  appId: "1:189201641262:web:6e0ef132fc1b7a2f3494bf",
  measurementId: "G-DZSVLSNXEC"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);