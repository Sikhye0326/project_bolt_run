import { useAuth } from "./auth";
import { LogIn, LogOut } from "lucide-react";

export function Header() {
  const { user, loading, signInWithGoogle, signOutUser } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 shadow-sm">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 4v6.5l4.5 2.5" />
              <circle cx="12" cy="14" r="6" />
              <path d="M12 8V4" />
            </svg>
          </div>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            RunMate
          </span>
        </div>

        {loading ? (
          <div className="h-9 w-20 animate-pulse rounded-full bg-slate-100" />
        ) : user ? (
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <img
                src={user.photoURL}
                alt={user.displayName}
                className="h-8 w-8 rounded-full object-cover ring-2 ring-primary-100"
                referrerPolicy="no-referrer"
              />
              <span className="hidden text-sm font-medium text-slate-800 sm:inline">
                {user.displayName}
              </span>
            </div>
            <button
              onClick={signOutUser}
              className="flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-slate-900"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">로그아웃</span>
            </button>
          </div>
        ) : (
          <button
            onClick={signInWithGoogle}
            className="flex items-center gap-1.5 rounded-full bg-primary-600 px-4 py-1.5 text-sm font-medium text-white transition hover:bg-primary-700"
          >
            <LogIn className="h-4 w-4" />
            구글 로그인
          </button>
        )}
      </div>
    </header>
  );
}
