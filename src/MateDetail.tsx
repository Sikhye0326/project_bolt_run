import { useEffect, useState } from "react";
import { useAuth } from "./auth";
import { getMatePost, toggleApply } from "./services";
import { ChatRoom } from "./ChatRoom";
import { MatePost } from "./types";
import { formatDate, formatRelative } from "./utils";
import { ArrowLeft, Calendar, Clock, MapPin, Gauge, Users, Check, MessageCircle } from "lucide-react";

export function MateDetail({
  postId,
  onBack,
}: {
  postId: string;
  onBack: () => void;
}) {
  const { user } = useAuth();
  const [post, setPost] = useState<MatePost | null>(null);
  const [loading, setLoading] = useState(true);
  const [showChat, setShowChat] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const p = await getMatePost(postId);
      if (cancelled) return;
      setPost(p as MatePost | null);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [postId]);

  if (loading) {
    return (
      <div className="h-64 animate-pulse rounded-2xl bg-slate-100" />
    );
  }

  if (!post) {
    return (
      <div className="py-16 text-center">
        <p className="text-sm text-slate-500">게시글을 찾을 수 없어요</p>
        <button onClick={onBack} className="mt-3 text-sm text-primary-600">
          목록으로 돌아가기
        </button>
      </div>
    );
  }

  if (showChat) {
    return <ChatRoom postId={postId} onBack={() => setShowChat(false)} />;
  }

  const isHost = user && post.userId === user.uid;

  const handleApply = async () => {
    if (!user) return;
    await toggleApply(postId, user.uid);
    const updated = await getMatePost(postId);
    setPost(updated as MatePost | null);
  };

  return (
    <div className="space-y-4">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm text-slate-600 transition hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        목록으로
      </button>

      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        {/* 작성자 */}
        <div className="flex items-center gap-3">
          <img
            src={post.userPhoto}
            alt={post.userName}
            className="h-10 w-10 rounded-full object-cover ring-2 ring-primary-100"
            referrerPolicy="no-referrer"
          />
          <div>
            <p className="text-sm font-semibold text-slate-900">{post.userName}</p>
            <p className="text-xs text-slate-500">{formatRelative(post.createdAt)}</p>
          </div>
        </div>

        {/* 제목 */}
        <h2 className="mt-4 text-xl font-bold text-slate-900">{post.title}</h2>

        {/* 정보 그리드 */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <InfoChip icon={<Calendar className="h-4 w-4" />} label="날짜" value={formatDate(post.date)} />
          <InfoChip icon={<Clock className="h-4 w-4" />} label="시간" value={post.time} />
          <InfoChip icon={<MapPin className="h-4 w-4" />} label="장소" value={post.location} />
          <InfoChip icon={<Gauge className="h-4 w-4" />} label="페이스" value={post.pace} />
        </div>

        {/* 모집 인원 */}
        <div className="mt-3 flex items-center gap-2 rounded-xl bg-primary-50 px-4 py-3">
          <Users className="h-5 w-5 text-primary-600" />
          <span className="text-sm font-medium text-primary-700">
            모집 인원: {post.capacity}명
          </span>
        </div>

        {/* 상세 설명 */}
        {post.description && (
          <div className="mt-4">
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
              {post.description}
            </p>
          </div>
        )}
      </div>

      {/* 액션 버튼 */}
      {user ? (
        <div className="flex gap-3">
          {!isHost && (
            <button
              onClick={handleApply}
              className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition ${
                post.appliedByMe
                  ? "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  : "bg-primary-600 text-white hover:bg-primary-700"
              }`}
            >
              <Check className="h-4 w-4" />
              {post.appliedByMe ? "신청 완료 (취소하려면 클릭)" : "참가 신청하기"}
            </button>
          )}
          <button
            onClick={() => setShowChat(true)}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
          >
            <MessageCircle className="h-4 w-4" />
            채팅방 입장
          </button>
        </div>
      ) : (
        <div className="rounded-2xl border border-primary-100 bg-primary-50 px-4 py-3 text-center text-sm text-primary-700">
          로그인하면 참가 신청과 채팅방을 이용할 수 있어요
        </div>
      )}
    </div>
  );
}

function InfoChip({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5">
      <span className="text-slate-500">{icon}</span>
      <div>
        <p className="text-[10px] font-medium text-slate-500">{label}</p>
        <p className="text-sm font-semibold text-slate-800">{value}</p>
      </div>
    </div>
  );
}
