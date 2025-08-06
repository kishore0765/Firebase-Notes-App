import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDrUhbfui6rX2CZNpgwaYL1clHjf-6Qw4c",
  authDomain: "notenest-b6ff3.firebaseapp.com",
  projectId: "notenest-b6ff3",
  storageBucket: "notenest-b6ff3.firebasestorage.app",
  messagingSenderId: "1042160631594",
  appId: "1:1042160631594:web:bd33502d16bc8b1f056853"
};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export { db };