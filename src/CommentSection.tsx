import { useEffect, useState } from "react";
import { useAuth } from "./auth";
import { subscribeComments, addComment, deleteComment } from "./services";
import { Comment } from "./types";
import { formatRelative } from "./utils";
import { Trash2, Send } from "lucide-react";

export function CommentSection({ recordId }: { recordId: string }) {
  const { user } = useAuth();
  const [comments, setComments] = useState<Comment[]>([]);
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const unsub = subscribeComments(recordId, setComments);
    return unsub;
  }, [recordId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !text.trim()) return;
    try {
      await addComment(user, recordId, text.trim());
      setText("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="border-t border-slate-100 pt-3">
      <button
        onClick={() => setOpen((o) => !o)}
        className="mb-2 text-xs font-medium text-slate-600 transition hover:text-slate-800"
      >
        댓글 {comments.length > 0 && `(${comments.length})`} {open ? "접기" : "펼치기"}
      </button>

      {open && (
        <>
          <div className="mb-3 space-y-2">
            {comments.map((c) => (
              <div key={c.id} className="flex items-start gap-2">
                <img
                  src={c.userPhoto}
                  alt={c.userName}
                  className="mt-0.5 h-6 w-6 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 rounded-xl bg-slate-50 px-3 py-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-800">
                      {c.userName}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-slate-500">
                        {formatRelative(c.createdAt)}
                      </span>
                      {user && user.uid === c.userId && (
                        <button
                          onClick={() => deleteComment(c.id)}
                          className="text-slate-300 transition hover:text-red-500"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="mt-0.5 text-sm text-slate-700">{c.text}</p>
                </div>
              </div>
            ))}
            {comments.length === 0 && (
              <p className="py-2 text-center text-xs text-slate-500">
                첫 댓글을 남겨보세요
              </p>
            )}
          </div>

          {user ? (
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="댓글 작성…"
                maxLength={200}
                className="flex-1 rounded-full border border-slate-200 px-4 py-2 text-sm outline-none transition focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
              />
              <button
                type="submit"
                disabled={!text.trim()}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-600 text-white transition hover:bg-primary-700 disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          ) : (
            <p className="py-1 text-center text-xs text-slate-400">
              댓글 작성은 로그인 후 가능합니다
            </p>
          )}
        </>
      )}
    </div>
  );
}
