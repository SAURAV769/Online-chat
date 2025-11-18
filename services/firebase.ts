
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

// Firebase configuration extracted from the user's provided JSON
const firebaseConfig = {
  apiKey: "AIzaSyCQCbMn7EgzGlwxFCNnmAvfE7Pyukndb_4",
  authDomain: "free-chat-app-3afca.firebaseapp.com",
  databaseURL: "https://free-chat-app-3afca-default-rtdb.firebaseio.com",
  projectId: "free-chat-app-3afca",
  storageBucket: "free-chat-app-3afca.firebasestorage.app",
  messagingSenderId: "1005529941951", // Often available in Firebase console
  appId: "1:1005529941951:web:dd13285984244672f7830a" // Example App ID, can be omitted
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

export { auth, db };
