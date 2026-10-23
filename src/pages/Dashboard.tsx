import { Link } from "react-router-dom";
import { useState } from "react";
import { LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import AppointmentsPanel from "@/components/dashboard/AppointmentsPanel";
import CourtDatesPanel from "@/components/dashboard/CourtDatesPanel";

type Tab = "appointments" | "court-dates";

const Dashboard = () => {
  const { session, isAdmin, signOut } = useAuth();
  const [tab, setTab] = useState<Tab>("appointments");

  const tabs: { key: Tab; label: string }[] = [
    { key: "appointments", label: "Appointments" },
    { key: "court-dates", label: "Court Dates" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Internal header */}
      <header className="navy-gradient sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-baseline gap-4">
              <span className="font-serif text-2xl md:text-3xl font-semibold tracking-wider text-white">
                C <span className="font-logo text-gold">&</span> E
              </span>
              <span className="hidden sm:block text-xs font-sans font-semibold uppercase tracking-widest text-gold">
                Internal Dashboard
              </span>
            </Link>

            <div className="flex items-center gap-4">
              <span className="hidden md:block text-sm text-white/70">{session?.user.email}</span>
              <button
                onClick={signOut}
                className="inline-flex items-center gap-2 px-4 py-2 border border-white/30 text-white text-xs font-semibold uppercase tracking-wider rounded-sm hover:border-gold hover:text-gold transition-colors"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-8">
            {tabs.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`pb-3 pt-1 text-sm font-sans font-semibold uppercase tracking-widest border-b-2 transition-colors ${
                  tab === t.key
                    ? "text-gold border-gold"
                    : "text-white/60 border-transparent hover:text-white"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="py-10 lg:py-14">
        <div className="container mx-auto px-6 lg:px-12">
          {!isAdmin && (
            <p className="mb-8 text-xs text-muted-foreground">
              You are signed in with read access. Ask a partner (admin) for changes.
            </p>
          )}
          {tab === "appointments" ? <AppointmentsPanel isAdmin={isAdmin} /> : <CourtDatesPanel isAdmin={isAdmin} />}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
