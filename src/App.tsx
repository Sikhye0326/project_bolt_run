import { useState } from "react";
import { AuthProvider } from "./auth";
import { Header } from "./Header";
import { RecordsTab } from "./RecordsTab";
import { MatesTab } from "./MatesTab";
import { Footprints, Users } from "lucide-react";

type Tab = "records" | "mates";

function AppContent() {
  const [tab, setTab] = useState<Tab>("records");

  return (
    <div className="min-h-screen bg-slate-25">
      <Header />

      <main className="mx-auto max-w-3xl px-4 py-6 pb-24">
        {tab === "records" ? <RecordsTab /> : <MatesTab />}
      </main>

      {/* 하단 탭바 */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-100 bg-white/90 backdrop-blur-lg">
        <div className="mx-auto flex max-w-3xl">
          <TabButton
            active={tab === "records"}
            onClick={() => setTab("records")}
            icon={<Footprints className="h-5 w-5" />}
            label="러닝 기록"
          />
          <TabButton
            active={tab === "mates"}
            onClick={() => setTab("mates")}
            icon={<Users className="h-5 w-5" />}
            label="러닝 메이트"
          />
        </div>
      </nav>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-1 flex-col items-center gap-1 py-3 transition ${
        active ? "text-primary-600" : "text-slate-400 hover:text-slate-600"
      }`}
    >
      {icon}
      <span className="text-xs font-medium">{label}</span>
      {active && (
        <span className="absolute bottom-0 h-0.5 w-12 rounded-full bg-primary-600" />
      )}
    </button>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
