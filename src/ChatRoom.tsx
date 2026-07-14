import { useEffect, useRef, useState } from "react";
import { useAuth } from "./auth";
import { subscribeChat, sendChat, deleteChatMessage } from "./chatService";
import { ChatMessage } from "./types";
import { formatRelative } from "./utils";
import { Send, Trash2, ArrowLeft, Users } from "lucide-react";

export function ChatRoom({
  postId,
  onBack,
}: {
  postId: string;
  onBack: () => void;
}) {
  const { user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [text, setText] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsub = subscribeChat(postId, setMessages);
    return unsub;
  }, [postId]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !text.trim()) return;
    try {
      await sendChat(user, postId, text.trim());
      setText("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col">
      {/* 채팅방 헤더 */}
      <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
        <button
          onClick={onBack}
          className="rounded-full p-1.5 text-slate-600 transition hover:bg-slate-100"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-primary-600" />
          <span className="text-sm font-semibold text-slate-900">채팅방</span>
        </div>
      </div>

      {/* 메시지 목록 */}
      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto py-4">
        {messages.length === 0 ? (
          <div className="flex h-full items-center justify-center">
            <p className="text-sm text-slate-500">
              아직 메시지가 없어요. 첫 인사를 남겨보세요!
            </p>
          </div>
        ) : (
          messages.map((m) => {
            const isMine = user && m.userId === user.uid;
            return (
              <div
                key={m.id}
                className={`flex items-start gap-2 ${isMine ? "flex-row-reverse" : ""}`}
              >
                <img
                  src={m.userPhoto}
                  alt={m.userName}
                  className="mt-0.5 h-8 w-8 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className={`max-w-[70%] ${isMine ? "items-end" : "items-start"} flex flex-col`}>
                  <span className="mb-0.5 text-xs font-medium text-slate-600">
                    {m.userName}
                  </span>
                  <div
                    className={`rounded-2xl px-3 py-2 text-sm ${
                      isMine
                        ? "bg-primary-600 text-white"
                        : "bg-slate-100 text-slate-800"
                    }`}
                  >
                    {m.text}
                  </div>
                  <div className={`mt-0.5 flex items-center gap-2 ${isMine ? "flex-row-reverse" : ""}`}>
                    <span className="text-[10px] text-slate-500">
                      {formatRelative(m.createdAt)}
                    </span>
                    {isMine && (
                      <button
                        onClick={() => deleteChatMessage(postId, m.id)}
                        className="text-slate-300 transition hover:text-red-500"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* 입력창 */}
      {user ? (
        <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-slate-100 pt-3">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="메시지 입력…"
            maxLength={500}
            className="flex-1 rounded-full border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
          />
          <button
            type="submit"
            disabled={!text.trim()}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-white transition hover:bg-primary-700 disabled:opacity-40"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      ) : (
        <p className="border-t border-slate-100 pt-3 text-center text-xs text-slate-500">
          로그인 후 채팅에 참여할 수 있습니다
        </p>
      )}
    </div>
  );
}
