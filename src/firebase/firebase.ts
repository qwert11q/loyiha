

import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyASbD3F6g9uoB_T5eattljwKymzfLfpWRU",
  authDomain: "g-88-66d15.firebaseapp.com",
  projectId: "g-88-66d15",
  storageBucket: "g-88-66d15.firebasestorage.app",
  databaseURL:"https://g-88-66d15-default-rtdb.asia-southeast1.firebasedatabase.app/",
  messagingSenderId: "20062572419",
  appId: "1:20062572419:web:dbc8b8ca5691a3c80af0b6",
  measurementId: "G-L4W40CSK98"
};
const app = initializeApp(firebaseConfig);

export const db=getFirestore(app)


export const auth = getAuth(app);

export const realdb = getDatabase(app);