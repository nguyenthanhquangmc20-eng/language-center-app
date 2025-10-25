import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// Import Platform to check if we are on web or mobile
import { Platform } from 'react-native'; 

// Import all the auth functions
import { 
  initializeAuth, 
  getAuth, // We'll use this for web
  getReactNativePersistence 
} from "firebase/auth";
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

// Your Firebase config object
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "12345...",
  appId: "1:12345..."
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore (this stays the same)
export const db = getFirestore(app);

// --- Conditionally initialize Auth ---

let auth;

if (Platform.OS === 'web') {
  // Use the standard web auth
  auth = getAuth(app);
} else {
  // Use the React Native auth with AsyncStorage
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage)
  });
}

// Export the 'auth' variable
export { auth };