/// <reference types="vite/client" />
import { getApps, initializeApp } from "firebase/app";
import { getAuth, signInAnonymously } from "firebase/auth";
import { addDoc, collection, getFirestore, serverTimestamp } from "firebase/firestore/lite";

const APP_NAME = "pamphlet-notes";
const PROJECT_ID = "pamphlet-464001";
export const NOTE_COLLECTION = "pamphletNotes_2026";

function getNoteApp() {
  const existing = getApps().find((app) => app.name === APP_NAME);
  if (existing) return existing;
  const apiKey = import.meta.env.VITE_FIREBASE_API_KEY;
  const appId = import.meta.env.VITE_FIREBASE_APP_ID;
  if (!apiKey || !appId) throw new Error("Firebase web config is missing");
  return initializeApp({
    apiKey,
    appId,
    projectId: PROJECT_ID,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || `${PROJECT_ID}.firebaseapp.com`,
  }, APP_NAME);
}

export async function submitNote(comment: string, performanceId: string | null) {
  const message = comment.trim();
  if (!message || message.length > 1000) throw new Error("Invalid comment");
  if (performanceId !== null && !/^M[0-9]{2,3}$/.test(performanceId)) throw new Error("Invalid performance");
  const app = getNoteApp();
  const auth = getAuth(app);
  await auth.authStateReady();
  const user = auth.currentUser ?? (await signInAnonymously(auth)).user;
  await addDoc(collection(getFirestore(app), NOTE_COLLECTION), {
    comment: message,
    performanceId,
    createdAt: serverTimestamp(),
    anonymousUid: user.uid,
  });
}
