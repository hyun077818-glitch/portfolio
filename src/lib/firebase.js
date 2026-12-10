import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

export const ADMIN_EMAIL = 'hyun077818@gmail.com';

export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyAzCIBLNR7mrNLqQ_vUwxOL3uVqJaeqzM8',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'altdiego-portfolio.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'altdiego-portfolio',
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'altdiego-portfolio.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '382686944373',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:382686944373:web:cd32fdc260783030526c3c',
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const db = getFirestore(app);
