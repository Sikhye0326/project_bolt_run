import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  Timestamp,
  runTransaction,
  increment,
  arrayUnion,
  arrayRemove,
  getDoc,
  updateDoc,
} from "firebase/firestore";
import { db } from "./firebase";
import { RunningRecord, Comment, AppUser, MatePost } from "./types";

// ── 러닝 기록 ──────────────────────────────────────────────
const RECORDS = "runningRecords";

export function subscribeRecords(
  currentUser: AppUser | null,
  onRecords: (records: RunningRecord[]) => void
) {
  const q = query(collection(db, RECORDS), orderBy("createdAt", "desc"));
  return onSnapshot(q, (snap) => {
    const records: RunningRecord[] = snap.docs.map((d) => {
      const data = d.data();
      const zappers: string[] = data.zappers ?? [];
      return {
        id: d.id,
        userId: data.userId,
        userName: data.userName,
        userPhoto: data.userPhoto,
        date: data.date,
        distance: data.distance,
        duration: data.duration,
        memo: data.memo,
        createdAt: (data.createdAt as Timestamp).toMillis(),
        zapCount: data.zapCount ?? 0,
        zappedByMe: currentUser ? zappers.includes(currentUser.uid) : false,
      };
    });
    onRecords(records);
  });
}

export async function addRecord(
  user: AppUser,
  data: { date: string; distance: number; duration: number; memo: string }
) {
  await addDoc(collection(db, RECORDS), {
    userId: user.uid,
    userName: user.displayName,
    userPhoto: user.photoURL,
    date: data.date,
    distance: data.distance,
    duration: data.duration,
    memo: data.memo,
    createdAt: Timestamp.now(),
    zapCount: 0,
    zappers: [],
  });
}

export async function deleteRecord(recordId: string) {
  await deleteDoc(doc(db, RECORDS, recordId));
}

export async function toggleZap(recordId: string, userId: string) {
  const ref = doc(db, RECORDS, recordId);
  await runTransaction(db, async (tx) => {
    const snap = await tx.get(ref);
    if (!snap.exists()) return;
    const zappers: string[] = snap.data().zappers ?? [];
    if (zappers.includes(userId)) {
      tx.update(ref, {
        zapCount: increment(-1),
        zappers: arrayRemove(userId),
      });
    } else {
      tx.update(ref, {
        zapCount: increment(1),
        zappers: arrayUnion(userId),
      });
    }
  });
}

// ── 댓글 ───────────────────────────────────────────────────
const COMMENTS = "comments";

export function subscribeComments(
  recordId: string,
  onComments: (comments: Comment[]) => void
) {
  const q = query(
    collection(db, COMMENTS),
    orderBy("createdAt", "asc")
  );
  return onSnapshot(q, (snap) => {
    const comments: Comment[] = snap.docs
      .map((d) => {
        const data = d.data();
        if (data.recordId !== recordId) return null;
        return {
          id: d.id,
          recordId: data.recordId,
          userId: data.userId,
          userName: data.userName,
          userPhoto: data.userPhoto,
          text: data.text,
          createdAt: (data.createdAt as Timestamp).toMillis(),
        } as Comment;
      })
      .filter((c): c is Comment => c !== null);
    onComments(comments);
  });
}

export async function addComment(
  user: AppUser,
  recordId: string,
  text: string
) {
  await addDoc(collection(db, COMMENTS), {
    recordId,
    userId: user.uid,
    userName: user.displayName,
    userPhoto: user.photoURL,
    text,
    createdAt: Timestamp.now(),
  });
}

export async function deleteComment(commentId: string) {
  await deleteDoc(doc(db, COMMENTS, commentId));
}

// ── 러닝 메이트 모집글 ─────────────────────────────────────
const MATE_POSTS = "matePosts";

export function subscribeMatePosts(
  currentUser: AppUser | null,
  onPosts: (posts: MatePost[]) => void
) {
  const q = query(collection(db, MATE_POSTS), orderBy("createdAt", "desc"));
  return onSnapshot(q, (snap) => {
    const posts: MatePost[] = snap.docs.map((d) => {
      const data = d.data();
      const applicants: string[] = data.applicants ?? [];
      return {
        id: d.id,
        userId: data.userId,
        userName: data.userName,
        userPhoto: data.userPhoto,
        title: data.title,
        date: data.date,
        time: data.time,
        location: data.location,
        pace: data.pace,
        capacity: data.capacity,
        description: data.description,
        createdAt: (data.createdAt as Timestamp).toMillis(),
        applicantCount: applicants.length,
        appliedByMe: currentUser ? applicants.includes(currentUser.uid) : false,
      };
    });
    onPosts(posts);
  });
}

export async function addMatePost(
  user: AppUser,
  data: {
    title: string;
    date: string;
    time: string;
    location: string;
    pace: string;
    capacity: number;
    description: string;
  }
) {
  await addDoc(collection(db, MATE_POSTS), {
    userId: user.uid,
    userName: user.displayName,
    userPhoto: user.photoURL,
    ...data,
    createdAt: Timestamp.now(),
    applicants: [],
  });
}

export async function toggleApply(postId: string, userId: string) {
  const ref = doc(db, MATE_POSTS, postId);
  const snap = await getDoc(ref);
  if (!snap.exists()) return;
  const applicants: string[] = snap.data().applicants ?? [];
  if (applicants.includes(userId)) {
    await updateDoc(ref, { applicants: arrayRemove(userId) });
  } else {
    await updateDoc(ref, { applicants: arrayUnion(userId) });
  }
}

export async function getMatePost(
  postId: string
): Promise<null | Omit<MatePost, "applicantCount" | "appliedByMe">> {
  const snap = await getDoc(doc(db, MATE_POSTS, postId));
  if (!snap.exists()) return null;
  const data = snap.data();
  return {
    id: snap.id,
    userId: data.userId,
    userName: data.userName,
    userPhoto: data.userPhoto,
    title: data.title,
    date: data.date,
    time: data.time,
    location: data.location,
    pace: data.pace,
    capacity: data.capacity,
    description: data.description,
    createdAt: (data.createdAt as Timestamp).toMillis(),
  };
}
