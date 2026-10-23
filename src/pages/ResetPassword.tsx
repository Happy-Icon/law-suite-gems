import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

const ResetPassword = () => {
  const navigate = useNavigate();
  const isRecovery = window.location.hash.includes("type=recovery");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const inputClasses =
    "w-full px-4 py-3 bg-secondary border border-border rounded-sm text-sm focus:outline-none focus:border-gold transition-colors";

  // Step 1: request a reset link
  const handleRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setNotice("");
    setBusy(true);
    const { error: err } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + "/reset-password",
    });
    setBusy(false);
    if (err) {
      setError(err.message);
      return;
    }
    setNotice("If that address has an account, a reset link is on its way. Check your inbox.");
  };

  // Step 2: arrive from the recovery link and set a new password
  const handleSetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    setBusy(true);
    const { error: err } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (err) {
      setError(err.message);
      return;
    }
    navigate("/dashboard", { replace: true });
  };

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
          {isRecovery ? (
            <>
              <h1 className="text-xl font-serif font-semibold mb-8">Set a new password</h1>
              <form onSubmit={handleSetPassword} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium mb-2">New Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={inputClasses}
                    minLength={6}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Confirm Password</label>
                  <input
                    type="password"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    className={inputClasses}
                    minLength={6}
                    required
                  />
                </div>
                {error && <p className="text-sm text-destructive">{error}</p>}
                <button
                  type="submit"
                  disabled={busy}
                  className="w-full inline-flex items-center justify-center px-8 py-4 gold-gradient text-navy font-semibold text-sm uppercase tracking-wider rounded-sm hover:opacity-90 transition-opacity disabled:opacity-60"
                >
                  {busy ? "Please wait…" : "Update Password"}
                </button>
              </form>
            </>
          ) : (
            <>
              <h1 className="text-xl font-serif font-semibold mb-4">Reset your password</h1>
              <p className="text-sm text-muted-foreground mb-8">
                Enter the email linked to your staff account and we'll send a reset link.
              </p>
              <form onSubmit={handleRequest} className="space-y-5">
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
                {error && <p className="text-sm text-destructive">{error}</p>}
                {notice && <p className="text-sm text-gold">{notice}</p>}
                <button
                  type="submit"
                  disabled={busy}
                  className="w-full inline-flex items-center justify-center px-8 py-4 gold-gradient text-navy font-semibold text-sm uppercase tracking-wider rounded-sm hover:opacity-90 transition-opacity disabled:opacity-60"
                >
                  {busy ? "Please wait…" : "Send Reset Link"}
                </button>
              </form>
            </>
          )}

          <p className="mt-6 text-center text-sm text-muted-foreground">
            <Link to="/staff/login" className="hover:text-gold transition-colors">
              Back to sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
