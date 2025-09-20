// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAo5rxES0JRHIcE6S2uazfkN0_ooOulZC0",
  authDomain: "netflixgpt-88a54.firebaseapp.com",
  projectId: "netflixgpt-88a54",
  storageBucket: "netflixgpt-88a54.firebasestorage.app",
  messagingSenderId: "248809615553",
  appId: "1:248809615553:web:58764c6a56294ced302440",
  measurementId: "G-ZXS6RJ7LVB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app