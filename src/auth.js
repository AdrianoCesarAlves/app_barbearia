// auth.js - inicializa Firebase e fornece utilitários de autenticação
import { firebaseConfig } from "../firebase-config.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import {
  getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword,
  signOut, onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
import {
  getFirestore, doc, setDoc, getDoc
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export async function signUp(email, password, role){
  const userCred = await createUserWithEmailAndPassword(auth, email, password);
  // create a user doc with role
  await setDoc(doc(db, "users", userCred.user.uid), {
    email: email,
    role: role,
    createdAt: new Date()
  });
  return userCred;
}

export async function signIn(email, password){
  return await signInWithEmailAndPassword(auth, email, password);
}

export async function logout(){
  return await signOut(auth);
}

// Helper: get role for current user
export async function getCurrentUserRole(uid){
  if(!uid) return null;
  const snap = await getDoc(doc(db,"users",uid));
  if(!snap.exists()) return null;
  return snap.data().role;
}

// Automatically redirect based on role
onAuthStateChanged(auth, async user => {
  if(!user) return;
  const role = await getCurrentUserRole(user.uid);
  // if on login page and user is logged in, redirect
  if(window.location.pathname.endsWith("/login.html")){
    if(role === "barbeiro") window.location.href = "/public/barber.html";
    else window.location.href = "/public/index.html";
  }
});