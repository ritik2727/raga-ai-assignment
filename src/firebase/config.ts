// src/firebase/config.ts
// ─────────────────────────────────────────────────────────────
// HOW TO GET FIREBASE CREDENTIALS — Step by step:
//
//  1. Go to https://console.firebase.google.com
//  2. Click "Add project" → name it (e.g. "medicore")
//  3. Disable Google Analytics (optional) → click "Create project"
//  4. In your project dashboard, click the </> (Web) icon to add a web app
//  5. Enter an app nickname (e.g. "medicore-web") → click "Register app"
//  6. Firebase will show you a config object like below — COPY IT
//  7. Enable Authentication:
//       Sidebar → Build → Authentication → Get started
//       → Sign-in method tab → Enable "Email/Password"
//  8. Paste the values from step 6 into the .env file (see .env.example)
// ─────────────────────────────────────────────────────────────

import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export default app
