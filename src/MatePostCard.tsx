import { MatePost } from "./types";
import { formatRelative } from "./utils";
import { Clock, MapPin, Gauge, Users, ChevronRight } from "lucide-react";

export function MatePostCard({
  post,
  onClick,
}: {
  post: MatePost;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="group flex w-full items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 text-left shadow-sm transition hover:border-primary-200 hover:shadow-md"
    >
      <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 text-white">
        <span className="text-lg font-bold leading-none">
          {post.date ? new Date(post.date).getDate() : "-"}
        </span>
        <span className="text-[10px] font-medium opacity-90">
          {post.date
            ? new Date(post.date).toLocaleDateString("ko-KR", { month: "short" })
            : ""}
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-slate-900">
          {post.title}
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" /> {post.time}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="h-3 w-3" /> {post.location}
          </span>
          <span className="flex items-center gap-1">
            <Gauge className="h-3 w-3" /> {post.pace}
          </span>
        </div>
        <div className="mt-1.5 flex items-center gap-3">
          <span className="flex items-center gap-1 text-xs font-medium text-primary-600">
            <Users className="h-3.5 w-3.5" />
            {post.applicantCount} / {post.capacity}명
          </span>
          <span className="text-[10px] text-slate-400">
            {formatRelative(post.createdAt)}
          </span>
        </div>
      </div>

      <ChevronRight className="h-5 w-5 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-primary-600" />
    </button>
  );
}
