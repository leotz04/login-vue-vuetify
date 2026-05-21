import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

// Configura aquí tus credenciales de Firebase
// Obtén estas desde: https://console.firebase.google.com/
// Ve el archivo FIREBASE_SETUP.md para instrucciones detalladas
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyDemoApiKey123456789",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "tu-proyecto.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "tu-proyecto",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "tu-proyecto.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "123456789",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:123456789:web:abcdef1234567890"
}

// Inicializa Firebase
const app = initializeApp(firebaseConfig)

// Obtén la instancia de autenticación
export const auth = getAuth(app)

export default app
