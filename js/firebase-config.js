// ============================================================
//  PASTE YOUR FIREBASE CONFIG HERE
//  Firebase Console → Project Settings → Your apps → SDK setup
// ============================================================
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// ============================================================
//  ADMIN PASSWORD  (change this to something strong)
// ============================================================
const ADMIN_PASSWORD = "change_me_123";

// Init Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const app = initializeApp(firebaseConfig);
const db  = getFirestore(app);

export { db, ADMIN_PASSWORD };
