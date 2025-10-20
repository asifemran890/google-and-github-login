// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDS-bZPjvXwGupInd5Qgp4se2T_0ND-Cdc",
  authDomain: "github-and--login.firebaseapp.com",
  projectId: "github-and--login",
  storageBucket: "github-and--login.firebasestorage.app",
  messagingSenderId: "173349866265",
  appId: "1:173349866265:web:70caed2b3242b7cd34d388",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider, signInWithPopup, signOut };
