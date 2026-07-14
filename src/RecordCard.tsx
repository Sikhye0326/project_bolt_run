import { useAuth } from "./auth";
import { RunningRecord } from "./types";
import { deleteRecord, toggleZap } from "./services";
import { CommentSection } from "./CommentSection";
import { formatRelative, formatPace } from "./utils";
import { Zap, Trash2, MapPin, Clock, Route } from "lucide-react";

export function RecordCard({ record }: { record: RunningRecord }) {
  const { user } = useAuth();

  const handleDelete = async () => {
    if (confirm("이 기록을 삭제하시겠습니까?")) {
      await deleteRecord(record.id);
    }
  };

  const handleZap = async () => {
    if (!user) return;
    await toggleZap(record.id, user.uid);
  };

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:shadow-md">
      {/* 헤더 */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <img
            src={record.userPhoto}
            alt={record.userName}
            className="h-10 w-10 rounded-full object-cover ring-2 ring-primary-100"
            referrerPolicy="no-referrer"
          />
          <div>
            <p className="text-sm font-semibold text-slate-900">
              {record.userName}
            </p>
            <p className="text-xs text-slate-500">{formatRelative(record.createdAt)}</p>
          </div>
        </div>
        {user && user.uid === record.userId && (
          <button
            onClick={handleDelete}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* 기록 정보 */}
      <div className="mt-4 grid grid-cols-3 gap-2">
        <div className="rounded-xl bg-primary-50 px-3 py-2.5 text-center">
          <Route className="mx-auto mb-1 h-4 w-4 text-primary-600" />
          <p className="text-lg font-bold text-primary-700">
            {record.distance.toFixed(1)}
          </p>
          <p className="text-[10px] font-medium text-primary-600">km</p>
        </div>
        <div className="rounded-xl bg-blue-50 px-3 py-2.5 text-center">
          <Clock className="mx-auto mb-1 h-4 w-4 text-blue-600" />
          <p className="text-lg font-bold text-blue-700">{record.duration}</p>
          <p className="text-[10px] font-medium text-blue-600">분</p>
        </div>
        <div className="rounded-xl bg-amber-50 px-3 py-2.5 text-center">
          <div className="mx-auto mb-1 flex h-4 items-center justify-center">
            <span className="text-sm font-bold text-amber-600">P</span>
          </div>
          <p className="text-lg font-bold text-amber-700">
            {formatPace(record.duration, record.distance)}
          </p>
          <p className="text-[10px] font-medium text-amber-600">페이스</p>
        </div>
      </div>

      {/* 날짜 + 메모 */}
      <div className="mt-3 flex items-center gap-2 text-xs text-slate-600">
        <MapPin className="h-3.5 w-3.5" />
        {record.date}
      </div>
      {record.memo && (
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {record.memo}
        </p>
      )}

      {/* ⚡ 버튼 */}
      <div className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-3">
        <button
          onClick={handleZap}
          disabled={!user}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition ${
            record.zappedByMe
              ? "bg-amber-100 text-amber-600"
              : "bg-slate-50 text-slate-500 hover:bg-slate-100"
          } ${!user ? "cursor-not-allowed opacity-60" : ""}`}
        >
          <Zap
            className={`h-4 w-4 ${record.zappedByMe ? "fill-amber-400 text-amber-500" : ""}`}
          />
          {record.zapCount > 0 && record.zapCount}
        </button>
        {!user && (
          <span className="text-xs text-slate-400">로그인 후 누를 수 있어요</span>
        )}
      </div>

      {/* 댓글 */}
      <CommentSection recordId={record.id} />
    </div>
  );
}
