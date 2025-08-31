import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBOIRhwA20-81Q4fLHkW08xmA223rbhKrg",
  authDomain: "questgenie.firebaseapp.com",
  projectId: "questgenie",
  storageBucket: "questgenie.firebasestorage.app",
  messagingSenderId: "859434148060",
  appId: "1:859434148060:web:299a5459de63f4d3191419"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };
