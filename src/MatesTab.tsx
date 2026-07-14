import { useEffect, useState } from "react";
import { useAuth } from "./auth";
import { subscribeMatePosts } from "./services";
import { MatePost } from "./types";
import { MatePostForm } from "./MatePostForm";
import { MatePostCard } from "./MatePostCard";
import { MateDetail } from "./MateDetail";

export function MatesTab() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<MatePost[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    const unsub = subscribeMatePosts(user, (p) => {
      setPosts(p);
      setLoading(false);
    });
    return unsub;
  }, [user]);

  if (selectedId) {
    return (
      <MateDetail postId={selectedId} onBack={() => setSelectedId(null)} />
    );
  }

  return (
    <div className="space-y-4">
      <MatePostForm />

      {!user && (
        <div className="rounded-2xl border border-primary-100 bg-primary-50 px-4 py-3 text-center text-sm text-primary-700">
          로그인하면 모집글 상세 조회, 작성, 참가 신청, 채팅이 가능해요
        </div>
      )}

      {loading ? (
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-20 animate-pulse rounded-2xl bg-slate-100" />
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-slate-200 py-16 text-center">
          <p className="text-sm text-slate-500">아직 등록된 모집글이 없어요</p>
        </div>
      ) : (
        posts.map((p) => (
          <MatePostCard key={p.id} post={p} onClick={() => setSelectedId(p.id)} />
        ))
      )}
    </div>
  );
}
