import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { initializeAuth, inMemoryPersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { File, Paths } from "expo-file-system";

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,

  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,

  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,

  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,

  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,

  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);

// export const auth = getAuth(app);
export const auth = initializeAuth(app, { persistence: inMemoryPersistence });
export const db = getFirestore(app);
export const storage = getStorage(app);

const savePhotoLocally = (tempUri) => {
  const source = new File(tempUri);
  const dest = new File(Paths.document, `${Date.now()}.jpg`);
  source.copy(dest);
  return dest.uri;
};