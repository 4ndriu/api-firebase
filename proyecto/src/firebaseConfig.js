import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyC41OyQiRKuHD0ixDzksekak3imW-Rgjns",
  authDomain: "fir-9e7b2.firebaseapp.com",
  projectId: "fir-9e7b2",
  storageBucket: "fir-9e7b2.firebasestorage.app",
  messagingSenderId: "175121513646",
  appId: "1:175121513646:web:14b2e12792b5ffef41413f"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const db = getFirestore(app); // ✅ ¡Esto es necesario!
export { auth, db };