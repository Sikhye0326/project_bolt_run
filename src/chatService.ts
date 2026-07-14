import {
  ref,
  push,
  onValue,
  remove,
  serverTimestamp,
} from "firebase/database";
import { rtdb } from "./firebase";
import { AppUser, ChatMessage } from "./types";

// 채팅 메시지 경로: chats/{postId}
function chatRef(postId: string) {
  return ref(rtdb, `chats/${postId}`);
}

export function subscribeChat(
  postId: string,
  onMessages: (messages: ChatMessage[]) => void
) {
  const r = chatRef(postId);
  return onValue(r, (snap) => {
    const val = snap.val();
    if (!val) {
      onMessages([]);
      return;
    }
    const messages: ChatMessage[] = Object.entries(val).map(([id, m]) => {
      const msg = m as Omit<ChatMessage, "id">;
      return {
        id,
        userId: msg.userId,
        userName: msg.userName,
        userPhoto: msg.userPhoto,
        text: msg.text,
        createdAt: msg.createdAt,
      };
    });
    messages.sort((a, b) => a.createdAt - b.createdAt);
    onMessages(messages);
  });
}

export async function sendChat(
  user: AppUser,
  postId: string,
  text: string
) {
  await push(chatRef(postId), {
    userId: user.uid,
    userName: user.displayName,
    userPhoto: user.photoURL,
    text,
    createdAt: serverTimestamp(),
  });
}

export async function deleteChatMessage(postId: string, messageId: string) {
  await remove(ref(rtdb, `chats/${postId}/${messageId}`));
}
