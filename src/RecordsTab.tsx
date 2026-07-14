import { useEffect, useState } from "react";
import { useAuth } from "./auth";
import { subscribeRecords } from "./services";
import { RunningRecord } from "./types";
import { RecordCard } from "./RecordCard";
import { RecordForm } from "./RecordForm";

export function RecordsTab() {
  const { user } = useAuth();
  const [records, setRecords] = useState<RunningRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeRecords(user, (recs) => {
      setRecords(recs);
      setLoading(false);
    });
    return unsub;
  }, [user]);

  return (
    <div className="space-y-4">
      <RecordForm />

      {!user && (
        <div className="rounded-2xl border border-primary-100 bg-primary-50 px-4 py-3 text-center text-sm text-primary-700">
          로그인하면 러닝 기록을 올리고 ⚡·댓글을 남길 수 있어요
        </div>
      )}

      {loading ? (
        <div className="space-y-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-48 animate-pulse rounded-2xl bg-slate-100" />
          ))}
        </div>
      ) : records.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-slate-200 py-16 text-center">
          <p className="text-sm text-slate-500">아직 등록된 러닝 기록이 없어요</p>
        </div>
      ) : (
        records.map((r) => <RecordCard key={r.id} record={r} />)
      )}
    </div>
  );
}
