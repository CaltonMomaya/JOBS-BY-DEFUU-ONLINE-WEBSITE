// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, push, set, onValue } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyA5zOvWn3zbA-FZ7ABPA-7qaYf7LB3PDLw",
  authDomain: "jobs-by-defuu.firebaseapp.com",
  projectId: "jobs-by-defuu",
  storageBucket: "jobs-by-defuu.firebasestorage.app",
  messagingSenderId: "79373200846",
  appId: "1:79373200846:web:4b0176c13fb0ffb81bcf9f",
  measurementId: "G-0PK3BY2TRR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { database, ref, push, set, onValue };