// firebase-config.js
// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { 
  getFirestore, 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  onSnapshot,
  doc,
  setDoc,
  getDoc,
  serverTimestamp,
  orderBy,
  limit
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";
import { 
  getStorage, 
  ref as storageRef, 
  uploadBytes, 
  getDownloadURL 
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-storage.js";

// Your web app's Firebase configuration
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
const db = getFirestore(app);
const storage = getStorage(app);

// Export Firestore and Storage functions
export { 
  db, 
  storage,
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  onSnapshot,
  doc,
  setDoc,
  getDoc,
  serverTimestamp,
  orderBy,
  limit,
  storageRef,
  uploadBytes, 
  getDownloadURL
};