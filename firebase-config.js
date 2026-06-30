// Shared Firebase config — import this in any page that needs auth/firestore.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBWYdeKlijVJUHUjzcCoPgZDumsgJFMDaw",
  authDomain: "zenova-4342f.firebaseapp.com",
  databaseURL: "https://zenova-4342f-default-rtdb.firebaseio.com",
  projectId: "zenova-4342f",
  storageBucket: "zenova-4342f.firebasestorage.app",
  messagingSenderId: "132378238032",
  appId: "1:132378238032:web:6fe0055d9d5b50b3050555"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
