import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyCJxntERRTCI4Na4b9JSKS_sS_xhQRxDm4',
  authDomain: 'ksiegozbior-pl.firebaseapp.com',
  databaseURL: 'https://ksiegozbior-pl-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'ksiegozbior-pl',
  storageBucket: 'ksiegozbior-pl.firebasestorage.app',
  messagingSenderId: '845727289627',
  appId: '1:845727289627:web:5be65968505a85c0aa83be',
  measurementId: 'G-WM11ZKB00G',
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

// Inicjalizacja Analytics tylko w przeglądarce
let analytics;
isSupported().then(supported =>
{
  if (supported) analytics = getAnalytics(app);
  else console.warn('Firebase Analytics nie jest obsługiwany w tym środowisku.');
});
export { analytics };
