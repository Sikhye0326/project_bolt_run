import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  setPersistence,
  browserLocalPersistence,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database";

// ============================================================
//  Firebase 설정값
//  아래 값을 본인의 Firebase 프로젝트 콘솔 값으로 교체하세요.
//  (Project Settings → General → Your apps → SDK setup and configuration)
// ============================================================
const firebaseConfig = {
  apiKey: "AIzaSyD71QTrxSif_b9sfDxwuHsV8T5q1Y55VWc",
  authDomain: "vibe-coding-e9746.firebaseapp.com",
  databaseURL:
    "https://vibe-coding-e9746-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "vibe-coding-e9746",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const rtdb = getDatabase(app);

// 세션을 브라우저 로컬에 유지하여 새로고침해도 로그인 상태가 유지됩니다.
setPersistence(auth, browserLocalPersistence).catch(() => {});
