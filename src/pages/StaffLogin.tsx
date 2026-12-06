import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

type Mode = "signin" | "signup";

const StaffLogin = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? "/dashboard";

  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setNotice("");
    setBusy(true);

    if (mode === "signin") {
      const { error: err } = await supabase.auth.signInWithPassword({ email, password });
      setBusy(false);
      if (err) {
        setError(err.message);
        return;
      }
      navigate(from, { replace: true });
      return;
    }

    const { data, error: err } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo: window.location.origin + "/staff/login",
      },
    });
    setBusy(false);
    if (err) {
      setError(err.message);
      return;
    }
    if (data.session === null) {
      setNotice("Account created. Check your email to confirm your address, then sign in.");
    } else {
      navigate("/dashboard", { replace: true });
    }
  };

  const inputClasses =
    "w-full px-4 py-3 bg-secondary border border-border rounded-sm text-sm focus:outline-none focus:border-gold transition-colors";

  return (
    <div className="min-h-screen navy-gradient flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <Link to="/" className="inline-block">
            <p className="font-serif text-4xl font-semibold tracking-wider text-white">
              C <span className="font-logo text-gold">&</span> E
            </p>
          </Link>
          <p className="mt-3 text-xs font-sans font-semibold uppercase tracking-widest text-gold">
            Staff Portal
          </p>
        </div>

        <div className="bg-card border border-border rounded-sm p-8 md:p-10">
          <div className="flex mb-8 border-b border-border">
            {(["signin", "signup"] as Mode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMode(m);
                  setError("");
                  setNotice("");
                }}
                className={`flex-1 pb-3 text-sm font-sans font-semibold uppercase tracking-widest transition-colors border-b-2 -mb-px ${
                  mode === m ? "text-gold border-gold" : "text-muted-foreground border-transparent hover:text-gold"
                }`}
              >
                {m === "signin" ? "Sign In" : "Create Account"}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {mode === "signup" && (
              <div>
                <label className="block text-sm font-medium mb-2">Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={inputClasses}
                  placeholder="Your full name"
                  required
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium mb-2">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClasses}
                placeholder="you@firm.co.ke"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputClasses}
                placeholder="••••••••"
                minLength={6}
                required
              />
            </div>

            {error && <p className="text-sm text-destructive">{error}</p>}
            {notice && <p className="text-sm text-gold">{notice}</p>}

            <button
              type="submit"
              disabled={busy}
              className="w-full inline-flex items-center justify-center px-8 py-4 gold-gradient text-navy font-semibold text-sm uppercase tracking-wider rounded-sm hover:opacity-90 transition-opacity disabled:opacity-60"
            >
              {busy ? "Please wait…" : mode === "signin" ? "Sign In" : "Create Account"}
            </button>
          </form>

          {mode === "signin" && (
            <p className="mt-6 text-center text-sm text-muted-foreground">
              <Link to="/reset-password" className="hover:text-gold transition-colors">
                Forgot your password?
              </Link>
            </p>
          )}
        </div>

        <p className="mt-8 text-center text-xs text-white/50">
          Internal use only. Access is limited to firm personnel.
        </p>
      </div>
    </div>
  );
};

export default StaffLogin;
