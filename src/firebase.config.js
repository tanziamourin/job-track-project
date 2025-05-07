// firebase.config.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyARUAE9pxxvql7TYSPs5Po2L7n1NWL5zeo",
  authDomain: "job-track-project-1a445.firebaseapp.com",
  projectId: "job-track-project-1a445",
  storageBucket: "job-track-project-1a445.firebasestorage.app",
  messagingSenderId: "950892499086",
  appId: "1:950892499086:web:09ccad70e104a0306db9df",
  measurementId: "G-2M1QFJC7Q0"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };
