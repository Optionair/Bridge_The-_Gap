import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyBEts27hCXn2mQRtv73EwqCo4SrrgyeVVw",
  authDomain: "log-register-e91d1.firebaseapp.com",
  databaseURL: "https://log-register-e91d1-default-rtdb.firebaseio.com",
  projectId: "log-register-e91d1",
  storageBucket: "log-register-e91d1.firebasestorage.app",
  messagingSenderId: "20169353087",
  appId: "1:20169353087:web:d2a1ddf7836c2a07589c4a",
  measurementId: "G-SKL2NEEBZT"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);