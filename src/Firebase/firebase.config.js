// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCQor7F1vtGfsg7Cq256T1Boi8TvBHvplQ",
  authDomain: "warm-paws-0707.firebaseapp.com",
  projectId: "warm-paws-0707",
  storageBucket: "warm-paws-0707.firebasestorage.app",
  messagingSenderId: "830081335341",
  appId: "1:830081335341:web:43c5ba010977a46f68b8a4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app