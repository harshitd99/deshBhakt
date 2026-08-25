// Firebase Authentication configuration
// Implemented in Phase 1.
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  type User,
} from "firebase/auth";

import { auth } from "./config";

export async function registerWithEmail(
  email: string,
  password: string,
) {
  const credential = await createUserWithEmailAndPassword(
    auth,
    email,
    password,
  );

  return credential.user;
}

export async function loginWithEmail(
  email: string,
  password: string,
) {
  const credential = await signInWithEmailAndPassword(
    auth,
    email,
    password,
  );

  return credential.user;
}

export async function logoutUser() {
  await signOut(auth);
}

export function subscribeToAuthState(
  callback: (user: User | null) => void,
) {
  return onAuthStateChanged(auth, callback);
}