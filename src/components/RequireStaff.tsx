import { Link, Navigate, useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import { useAuth } from "@/hooks/useAuth";

const RequireStaff = ({ children }: { children: ReactNode }) => {
  const { session, loading, isStaff } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/staff/login" state={{ from: location.pathname }} replace />;
  }

  if (!isStaff) {
    return (
      <div className="min-h-screen navy-gradient flex items-center justify-center px-6">
        <div className="max-w-md text-center bg-card border border-border rounded-sm p-10">
          <p className="font-serif text-3xl font-semibold tracking-wider mb-2">
            C <span className="font-logo text-gold">&</span> E
          </p>
          <h1 className="text-xl font-serif font-semibold mb-4">Access pending</h1>
          <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
            Your account is signed in, but it has not been granted dashboard access yet.
            The firm's partners can add your role from the admin panel.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              to="/"
              className="text-sm uppercase tracking-wider text-gold hover:opacity-80 transition-opacity"
            >
              Back to site
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export default RequireStaff;
