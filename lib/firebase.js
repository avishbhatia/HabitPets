import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const clientCredentials = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};

// Check if Firebase is configured
const isConfigured = clientCredentials.apiKey && 
                     clientCredentials.projectId &&
                     clientCredentials.apiKey !== 'your_api_key_here';

let auth = null;
let db = null;

if (isConfigured) {
  if (!getApps().length) {
    initializeApp(clientCredentials);
  }
  auth = getAuth();
  db = getFirestore();
}

export { auth, db };
export const firebaseConfigured = isConfigured;
