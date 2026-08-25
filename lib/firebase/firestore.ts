import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "./config";

export async function createUserDocument(
  userId: string,
  data: {
    name: string;
    email: string;
    role: "volunteer" | "ngo" | "admin";
  },
) {
  console.log("FIRESTORE: Starting user document creation");
  console.log("FIRESTORE: User ID:", userId);
  console.log("FIRESTORE: Data:", data);

  try {
    const userRef = doc(db, "users", userId);

    console.log("FIRESTORE: Writing document...");

    await setDoc(userRef, {
      id: userId,
      name: data.name,
      email: data.email,
      role: data.role,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    console.log("FIRESTORE: Document created successfully");

    return true;
  } catch (error) {
    console.error("FIRESTORE: Failed to create document");
    console.error(error);

    throw error;
  }
}

export async function getUserDocument(userId: string) {
  const userRef = doc(db, "users", userId);

  const snapshot = await getDoc(userRef);

  if (!snapshot.exists()) {
    return null;
  }

  return snapshot.data();
}

export async function updateUserDocument(
  userId: string,
  data: Record<string, unknown>,
) {
  const userRef = doc(db, "users", userId);

  await updateDoc(userRef, {
    ...data,
    updatedAt: serverTimestamp(),
  });
}